import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20; // px
const BOARD_SIZE = 400; // px

type Point = { x: number; y: number };

export const SnakeGame = () => {
    const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
    const [food, setFood] = useState<Point>({ x: 15, y: 15 });
    const [direction, setDirection] = useState<Point>({ x: 1, y: 0 });
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);

    const generateFood = useCallback(() => {
        return {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };
    }, []);

    const resetGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setFood(generateFood());
        setDirection({ x: 1, y: 0 });
        setGameOver(false);
        setScore(0);
    };

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            switch (e.key) {
                case 'ArrowUp': if(direction.y === 0) setDirection({ x: 0, y: -1 }); break;
                case 'ArrowDown': if(direction.y === 0) setDirection({ x: 0, y: 1 }); break;
                case 'ArrowLeft': if(direction.x === 0) setDirection({ x: -1, y: 0 }); break;
                case 'ArrowRight': if(direction.x === 0) setDirection({ x: 1, y: 0 }); break;
            }
        };
        document.addEventListener('keydown', handleKeyPress);
        return () => document.removeEventListener('keydown', handleKeyPress);
    }, [direction]);

    useEffect(() => {
        if (gameOver) return;
        const moveSnake = setInterval(() => {
            setSnake(prev => {
                const newHead = { x: prev[0].x + direction.x, y: prev[0].y + direction.y };
                
                // Check collisions
                if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE || 
                    prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
                    setGameOver(true);
                    return prev;
                }

                const newSnake = [newHead, ...prev];
                
                if (newHead.x === food.x && newHead.y === food.y) {
                    setScore(s => s + 10);
                    setFood(generateFood());
                } else {
                    newSnake.pop();
                }
                return newSnake;
            });
        }, 150);
        return () => clearInterval(moveSnake);
    }, [direction, food, gameOver, generateFood]);

    return (
        <div className="h-full bg-gray-900 flex flex-col items-center justify-center p-4">
            <div className="mb-4 flex justify-between w-[400px] text-white font-mono text-xl">
                <span>SCORE: {score}</span>
                <button onClick={resetGame} className="p-1 hover:bg-white/10 rounded"><RefreshCw size={20}/></button>
            </div>
            <div 
                className="bg-black relative border-4 border-gray-700 shadow-2xl rounded-lg overflow-hidden"
                style={{ width: BOARD_SIZE, height: BOARD_SIZE }}
            >
                {gameOver && (
                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center flex-col z-10 text-white">
                        <h2 className="text-3xl font-bold mb-4 text-red-500">GAME OVER</h2>
                        <button onClick={resetGame} className="px-6 py-2 bg-green-600 rounded-full font-bold hover:bg-green-500">TRY AGAIN</button>
                    </div>
                )}
                {/* Food */}
                <div 
                    className="absolute bg-red-500 rounded-full shadow-[0_0_10px_red]"
                    style={{ 
                        width: CELL_SIZE - 2, 
                        height: CELL_SIZE - 2, 
                        left: food.x * CELL_SIZE + 1, 
                        top: food.y * CELL_SIZE + 1 
                    }} 
                />
                {/* Snake */}
                {snake.map((segment, i) => (
                    <div 
                        key={`${segment.x}-${segment.y}-${i}`}
                        className={`absolute rounded-sm ${i === 0 ? 'bg-green-400 z-10' : 'bg-green-600'}`}
                        style={{ 
                            width: CELL_SIZE - 1, 
                            height: CELL_SIZE - 1, 
                            left: segment.x * CELL_SIZE, 
                            top: segment.y * CELL_SIZE 
                        }} 
                    />
                ))}
            </div>
             <p className="text-gray-500 mt-4 text-sm">Use Arrow Keys to Move</p>
        </div>
    );
};
