import React, { ReactNode } from 'react';

export enum AppID {
  FINDER = 'finder',
  TEXT_EDIT = 'text_edit',
  TERMINAL = 'terminal',
  CODE_STUDIO = 'code_studio',
  PAINT = 'paint',
  VIDEO_CUT = 'video_cut',
  GAME_CENTER = 'game_center',
  AI_CHAT = 'ai_chat',
  SETTINGS = 'settings',
  CALCULATOR = 'calculator'
}

export interface WindowState {
  id: string;
  appId: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { w: number; h: number };
  content?: ReactNode;
}

export interface AppConfig {
  id: AppID;
  name: string;
  icon: ReactNode; // We will use Lucide icons or emoji for simplicity
  defaultWidth: number;
  defaultHeight: number;
  component: React.ComponentType<any>;
}

export interface FileSystemItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  content?: string; // Simple text content for demo
  children?: FileSystemItem[];
  parentId?: string;
  icon?: string;
}

export interface OSContextType {
  windows: WindowState[];
  activeWindowId: string | null;
  launchApp: (appId: AppID) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, w: number, h: number) => void;
  wallpaper: string;
  setWallpaper: (url: string) => void;
}