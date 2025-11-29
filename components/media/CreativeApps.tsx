import React, { useState, useRef, useEffect } from 'react';
import { MousePointer,  Brush, Eraser, Download, Play, Pause, SkipForward, Scissors, Film } from 'lucide-react';

// --- Paint App ---
export const PaintApp = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set initial white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getPos = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDraw = (e: React.MouseEvent) => {
    isDrawing.current = true;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    
    ctx.lineTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDraw = () => {
    isDrawing.current = false;
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      <div className="h-12 bg-white border-b flex items-center px-4 gap-4 shadow-sm">
        <div className="flex bg-gray-100 rounded-lg p-1">
            <button onClick={() => setTool('brush')} className={`p-1.5 rounded ${tool === 'brush' ? 'bg-white shadow' : 'text-gray-500'}`}><Brush size={18}/></button>
            <button onClick={() => setTool('eraser')} className={`p-1.5 rounded ${tool === 'eraser' ? 'bg-white shadow' : 'text-gray-500'}`}><Eraser size={18}/></button>
        </div>
        <div className="w-px h-6 bg-gray-300"></div>
        <input type="color" value={color} onChange={e => setColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-none" />
        <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Size</span>
            <input type="range" min="1" max="20" value={brushSize} onChange={e => setBrushSize(Number(e.target.value))} className="w-24 accent-blue-500" />
        </div>
        <button className="ml-auto p-2 text-gray-600 hover:text-blue-500" title="Download"><Download size={18}/></button>
      </div>
      <div className="flex-1 overflow-hidden flex items-center justify-center p-4 bg-gray-200">
        <canvas 
            ref={canvasRef}
            width={800}
            height={600}
            className="bg-white shadow-lg cursor-crosshair max-w-full max-h-full"
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
        />
      </div>
    </div>
  );
};

// --- Video Editor Mock ---
export const VideoEditorApp = () => {
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    
    useEffect(() => {
        let interval: any;
        if (isPlaying) {
            interval = setInterval(() => {
                setCurrentTime(p => (p + 1) % 100);
            }, 100);
        }
        return () => clearInterval(interval);
    }, [isPlaying]);

    return (
        <div className="h-full flex flex-col bg-gray-900 text-gray-300">
            {/* Preview Area */}
            <div className="flex-1 flex gap-4 p-4 min-h-0">
                <div className="flex-[2] bg-black rounded-lg relative overflow-hidden flex items-center justify-center border border-gray-800">
                    <div className="text-center">
                        <Film size={48} className="mx-auto mb-2 text-gray-600"/>
                        <p className="text-gray-500">No Signal</p>
                    </div>
                    {/* Fake playhead overlay */}
                    <div className="absolute top-2 right-2 text-xs font-mono bg-black/50 px-2 rounded">
                        00:00:{currentTime.toString().padStart(2, '0')}
                    </div>
                </div>
                <div className="flex-1 bg-[#1c1c1c] rounded-lg border border-gray-800 p-3 overflow-y-auto">
                    <h3 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Project Assets</h3>
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="flex items-center gap-3 mb-2 p-2 hover:bg-white/5 rounded cursor-pointer">
                            <div className="w-10 h-8 bg-blue-900/40 rounded flex items-center justify-center"><Film size={12}/></div>
                            <div className="text-xs">
                                <div className="text-white">Clip_00{i}.mp4</div>
                                <div className="text-gray-500">1920x1080 • 24fps</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Timeline Tools */}
            <div className="h-10 border-t border-gray-800 bg-[#1c1c1c] flex items-center px-4 justify-between">
                <div className="flex gap-4">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-white">
                        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <button className="hover:text-white"><Scissors size={18} /></button>
                </div>
                <div className="text-xs font-mono">00:00:{currentTime.toString().padStart(2, '0')} / 00:01:40</div>
                <input type="range" className="w-32 accent-blue-500 h-1" />
            </div>

            {/* Timeline */}
            <div className="h-40 bg-[#111] border-t border-gray-800 relative overflow-x-auto overflow-y-hidden">
                {/* Ruler */}
                <div className="h-6 border-b border-gray-800 flex items-end text-[10px] text-gray-500 font-mono select-none">
                    {Array.from({length: 20}).map((_, i) => (
                        <div key={i} className="flex-1 border-l border-gray-700 pl-1">00:0{i}</div>
                    ))}
                </div>
                {/* Tracks */}
                <div className="p-2 space-y-2 relative">
                    {/* Playhead Line */}
                    <div className="absolute top-0 bottom-0 w-px bg-red-500 z-10 pointer-events-none transition-all duration-100" style={{ left: `${currentTime}%`}}>
                        <div className="w-3 h-3 -ml-1.5 bg-red-500 transform rotate-45 -mt-1.5"></div>
                    </div>
                    
                    <div className="h-12 bg-blue-900/30 rounded border border-blue-500/30 relative overflow-hidden group">
                        <span className="absolute left-2 top-2 text-xs text-blue-200 font-semibold pointer-events-none">Video Track 1</span>
                        <div className="absolute top-0 bottom-0 left-10 w-40 bg-blue-600/40 border-r border-blue-400/50"></div>
                        <div className="absolute top-0 bottom-0 left-60 w-60 bg-blue-600/40 border-r border-blue-400/50 border-l"></div>
                    </div>
                     <div className="h-12 bg-green-900/30 rounded border border-green-500/30 relative overflow-hidden">
                        <span className="absolute left-2 top-2 text-xs text-green-200 font-semibold pointer-events-none">Audio Track 1</span>
                         <div className="absolute top-1/2 left-0 right-0 h-8 -mt-4 opacity-50 flex items-center">
                            {/* Fake Waveform */}
                            <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjEwIj48cmVjdCB3aWR0aD0iMiIgaGVpZ2h0PSI2IiB4PSIxIiB5PSIyIiBmaWxsPSIjNGFkZTg4Ii8+PC9zdmc+')]"></div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};