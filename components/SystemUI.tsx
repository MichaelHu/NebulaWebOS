import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Minus, Square, Search, Wifi, Battery, Command, 
  Terminal, Type, Code, Image, Film, Gamepad2, BrainCircuit, 
  Settings as SettingsIcon, Calculator as CalcIcon, HardDrive
} from 'lucide-react';
import { AppID, WindowState } from '../types';

// --- Menu Bar ---
export const MenuBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-8 w-full bg-black/20 backdrop-blur-md text-white flex items-center justify-between px-4 text-sm font-medium fixed top-0 left-0 z-50 select-none shadow-sm">
      <div className="flex items-center gap-4">
        <span className="font-bold text-lg"></span>
        <span className="hidden sm:inline font-semibold">Nebula OS</span>
        <span className="hidden sm:inline opacity-80 hover:opacity-100 cursor-pointer">文件</span>
        <span className="hidden sm:inline opacity-80 hover:opacity-100 cursor-pointer">编辑</span>
        <span className="hidden sm:inline opacity-80 hover:opacity-100 cursor-pointer">视图</span>
        <span className="hidden sm:inline opacity-80 hover:opacity-100 cursor-pointer">前往</span>
        <span className="hidden sm:inline opacity-80 hover:opacity-100 cursor-pointer">窗口</span>
        <span className="hidden sm:inline opacity-80 hover:opacity-100 cursor-pointer">帮助</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 opacity-80">
          <Wifi size={16} />
          <Battery size={16} />
        </div>
        <span className="opacity-80">{time.toLocaleDateString()} {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        <Search size={16} className="cursor-pointer hover:opacity-80" />
      </div>
    </div>
  );
};

// --- Dock ---
interface DockProps {
  apps: { id: AppID; name: string; icon: React.ReactNode }[];
  onLaunch: (id: AppID) => void;
  openApps: string[]; // List of IDs currently open
}

export const Dock: React.FC<DockProps> = ({ apps, onLaunch, openApps }) => {
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex items-end gap-3 px-4 py-3 bg-white/20 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105">
        {apps.map((app) => {
           const isOpen = openApps.includes(app.id);
           return (
            <div key={app.id} className="group relative flex flex-col items-center">
              <button
                onClick={() => onLaunch(app.id)}
                className="w-12 h-12 sm:w-14 sm:h-14 bg-white/10 rounded-xl flex items-center justify-center text-white shadow-lg transition-all duration-200 hover:-translate-y-2 hover:bg-white/20 active:scale-95 border border-white/10"
              >
                {app.icon}
              </button>
              {isOpen && <div className="absolute -bottom-2 w-1 h-1 bg-white rounded-full opacity-80" />}
              <span className="absolute -top-10 bg-gray-900/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none backdrop-blur-sm border border-white/10">
                {app.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- Window Frame ---
interface WindowProps {
  window: WindowState;
  isActive: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowProps> = ({ 
  window, isActive, onClose, onMinimize, onMaximize, onFocus, onMove, onResize, children 
}) => {
  const isDragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFocus();
    if ((e.target as HTMLElement).closest('.window-controls')) return;
    
    isDragging.current = true;
    const rect = windowRef.current!.getBoundingClientRect();
    dragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      onMove(e.clientX - dragOffset.current.x, e.clientY - dragOffset.current.y);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    if (window.isOpen) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [window.isOpen, onMove]);

  if (!window.isOpen || window.isMinimized) return null;

  return (
    <div
      ref={windowRef}
      className={`absolute flex flex-col rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-[#f5f5f7] transition-shadow duration-200
        ${isActive ? 'shadow-[0_20px_50px_rgba(0,0,0,0.3)] ring-1 ring-white/20' : 'shadow-xl opacity-95 grayscale-[0.2]'}`}
      style={{
        width: window.size.w,
        height: window.size.h,
        transform: `translate(${window.position.x}px, ${window.position.y}px)`,
        zIndex: window.zIndex,
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div 
        className="h-10 bg-[#e0e0e0] flex items-center px-4 shrink-0 select-none cursor-default active:cursor-grabbing border-b border-gray-300"
        onMouseDown={handleMouseDown}
      >
        <div className="flex gap-2 window-controls">
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center group shadow-inner">
            <X size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onMinimize(); }} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center group shadow-inner">
            <Minus size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onMaximize(); }} className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center group shadow-inner">
             {window.isMaximized ? <Minus size={8} className="text-black/50 opacity-0 group-hover:opacity-100 transform rotate-45" /> : <Square size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />}
          </button>
        </div>
        <div className="flex-1 text-center text-xs font-semibold text-gray-600 truncate px-4">
          {window.title}
        </div>
        {/* Placeholder for right side tools if needed */}
        <div className="w-14"></div>
      </div>
      
      {/* Content Area */}
      <div className="flex-1 overflow-auto relative bg-white">
        {children}
      </div>

      {/* Resize Handle (Bottom Right) */}
      <div 
        className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-50"
        onMouseDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
          const startX = e.clientX;
          const startY = e.clientY;
          const startW = window.size.w;
          const startH = window.size.h;

          const handleResizeMove = (moveEvent: MouseEvent) => {
            onResize(startW + (moveEvent.clientX - startX), startH + (moveEvent.clientY - startY));
          };
          const handleResizeUp = () => {
            document.removeEventListener('mousemove', handleResizeMove);
            document.removeEventListener('mouseup', handleResizeUp);
          };
          document.addEventListener('mousemove', handleResizeMove);
          document.addEventListener('mouseup', handleResizeUp);
        }}
      />
    </div>
  );
};
