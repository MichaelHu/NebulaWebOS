import React, { useState, useEffect } from 'react';
import { MenuBar, Dock, WindowFrame } from './components/SystemUI';
import { AppID, WindowState } from './types';
import { TerminalApp, TextEditApp, CodeStudioApp } from './components/productivity/EditorApps';
import { PaintApp, VideoEditorApp } from './components/media/CreativeApps';
import { SnakeGame } from './components/entertainment/Games';
import { FinderApp } from './components/system/Finder';
import { GeminiAssistant } from './components/apps/GeminiAssistant';
import { Terminal, Type, Code, Image, Film, Gamepad2, Search, BrainCircuit, HardDrive } from 'lucide-react';

// App Registry
const APPS = [
  { id: AppID.FINDER, name: 'Finder', icon: <HardDrive size={28} className="text-blue-400" />, component: FinderApp, w: 800, h: 500 },
  { id: AppID.AI_CHAT, name: 'Intelligence', icon: <BrainCircuit size={28} className="text-purple-500" />, component: GeminiAssistant, w: 400, h: 600 },
  { id: AppID.TEXT_EDIT, name: 'TextEdit', icon: <Type size={28} className="text-gray-400" />, component: TextEditApp, w: 600, h: 400 },
  { id: AppID.TERMINAL, name: 'Terminal', icon: <Terminal size={28} className="text-black" />, component: TerminalApp, w: 600, h: 400 },
  { id: AppID.CODE_STUDIO, name: 'Code Studio', icon: <Code size={28} className="text-blue-600" />, component: CodeStudioApp, w: 900, h: 600 },
  { id: AppID.PAINT, name: 'Paint', icon: <Image size={28} className="text-yellow-500" />, component: PaintApp, w: 800, h: 600 },
  { id: AppID.VIDEO_CUT, name: 'Cut Pro', icon: <Film size={28} className="text-pink-500" />, component: VideoEditorApp, w: 900, h: 600 },
  { id: AppID.GAME_CENTER, name: 'Games', icon: <Gamepad2 size={28} className="text-green-500" />, component: SnakeGame, w: 500, h: 600 },
];

const WALLPAPER_URL = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=3270&auto=format&fit=crop";

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [booting, setBooting] = useState(true);

  // Boot Sequence
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const bringToFront = (id: string) => {
    setActiveId(id);
    setWindows(prev => {
      const maxZ = Math.max(...prev.map(w => w.zIndex), 0);
      return prev.map(w => w.id === id ? { ...w, zIndex: maxZ + 1 } : w);
    });
  };

  const launchApp = (appId: AppID) => {
    const appConfig = APPS.find(a => a.id === appId);
    if (!appConfig) return;

    // Check if single instance app is already open (optional, simpler for OS logic)
    // For now, allow multiple instances
    const id = `${appId}-${Date.now()}`;
    const newWindow: WindowState = {
      id,
      appId,
      title: appConfig.name,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: windows.length + 1,
      // Randomize start pos slightly
      position: { x: 100 + (windows.length * 30), y: 50 + (windows.length * 30) },
      size: { w: appConfig.w, h: appConfig.h },
    };

    setWindows(prev => [...prev, newWindow]);
    setActiveId(id);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeId === id) setActiveId(null);
  };

  const updateWindow = (id: string, updates: Partial<WindowState>) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  if (booting) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center text-white">
        <div className="flex flex-col items-center animate-boot-up">
           <span className="text-6xl mb-8"></span>
           <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
             <div className="h-full bg-white w-full origin-left animate-[fadeIn_2s_ease-in-out]"></div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="h-screen w-screen overflow-hidden relative bg-cover bg-center select-none"
      style={{ backgroundImage: `url(${WALLPAPER_URL})` }}
    >
      {/* OS UI Layer */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" /> {/* Tint */}
      
      <MenuBar />
      
      {/* Desktop Area - Icons can go here */}
      <div className="absolute top-12 left-4 grid grid-cols-1 gap-6 z-0">
         <div onClick={() => launchApp(AppID.FINDER)} className="w-20 flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-16 h-16 bg-blue-100/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 shadow-lg group-hover:bg-blue-100/30 transition-colors">
                <HardDrive className="text-blue-300 w-10 h-10 drop-shadow-md" />
            </div>
            <span className="text-white text-xs font-medium drop-shadow-md px-2 py-0.5 rounded bg-black/20 group-hover:bg-blue-600/80 transition-colors">Macintosh HD</span>
         </div>
      </div>

      {/* Windows Layer */}
      <div className="absolute inset-0 top-8 bottom-20 pointer-events-none">
        {windows.map(window => {
          const AppConfig = APPS.find(a => a.id === window.appId);
          if (!AppConfig) return null;
          const AppComponent = AppConfig.component;

          return (
            <div key={window.id} className="pointer-events-auto">
                <WindowFrame
                window={window}
                isActive={activeId === window.id}
                onClose={() => closeWindow(window.id)}
                onMinimize={() => updateWindow(window.id, { isMinimized: true })}
                onMaximize={() => updateWindow(window.id, { isMaximized: !window.isMaximized, position: window.isMaximized ? {x: 100, y: 50} : {x:0, y:0}, size: window.isMaximized ? {w: AppConfig.w, h: AppConfig.h} : {w: window.innerWidth, h: window.innerHeight - 120} })} // Simplified maximize logic
                onFocus={() => bringToFront(window.id)}
                onMove={(x, y) => updateWindow(window.id, { position: { x, y } })}
                onResize={(w, h) => updateWindow(window.id, { size: { w, h } })}
                >
                <AppComponent />
                </WindowFrame>
            </div>
          );
        })}
      </div>

      <Dock 
        apps={APPS} 
        onLaunch={launchApp} 
        openApps={windows.map(w => w.appId)}
      />
    </div>
  );
}
