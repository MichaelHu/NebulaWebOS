import React, { useState } from 'react';
import { Folder, FileText, Image as ImageIcon, Music, Video, ChevronRight, HardDrive, Download, Home, Monitor, Cloud } from 'lucide-react';

// Mock File System
const fileSystem = [
    { name: 'Desktop', type: 'folder', items: [] },
    { name: 'Documents', type: 'folder', items: [
        { name: 'Project_Nebula_Specs.pdf', type: 'file', size: '2.4 MB' },
        { name: 'Notes.txt', type: 'file', size: '12 KB' },
    ]},
    { name: 'Downloads', type: 'folder', items: [
        { name: 'installer_v2.dmg', type: 'file', size: '145 MB' }
    ]},
    { name: 'Pictures', type: 'folder', items: [
        { name: 'Vacation.jpg', type: 'image', size: '4.2 MB' },
        { name: 'Screenshot_2023.png', type: 'image', size: '1.1 MB' }
    ]},
    { name: 'Movies', type: 'folder', items: [] },
];

export const FinderApp = () => {
    const [selectedPath, setSelectedPath] = useState('Documents');
    
    const currentItems = fileSystem.find(f => f.name === selectedPath)?.items || [];

    const SidebarItem = ({ icon: Icon, label }: { icon: any, label: string }) => (
        <div 
            onClick={() => setSelectedPath(label)}
            className={`flex items-center gap-3 px-3 py-1.5 rounded-lg cursor-pointer text-sm font-medium transition-colors ${selectedPath === label ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
        >
            <Icon size={18} />
            <span>{label}</span>
        </div>
    );

    return (
        <div className="h-full flex bg-white">
            {/* Sidebar */}
            <div className="w-48 bg-gray-50/80 backdrop-blur-xl border-r p-3 flex flex-col gap-6 pt-6">
                <div>
                    <div className="text-xs font-semibold text-gray-400 px-3 mb-2">Favorites</div>
                    <div className="space-y-0.5">
                        <SidebarItem icon={HardDrive} label="AirDrop" />
                        <SidebarItem icon={Monitor} label="Desktop" />
                        <SidebarItem icon={FileText} label="Documents" />
                        <SidebarItem icon={Download} label="Downloads" />
                        <SidebarItem icon={ImageIcon} label="Pictures" />
                    </div>
                </div>
                <div>
                    <div className="text-xs font-semibold text-gray-400 px-3 mb-2">iCloud</div>
                    <div className="space-y-0.5">
                        <SidebarItem icon={Cloud} label="iCloud Drive" />
                    </div>
                </div>
            </div>
            
            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <div className="h-10 border-b flex items-center px-4 gap-4 text-gray-500">
                    <div className="flex gap-4 text-gray-400">
                        <ChevronRight className="rotate-180 cursor-pointer hover:text-gray-800" />
                        <ChevronRight className="cursor-pointer hover:text-gray-800" />
                    </div>
                    <span className="font-semibold text-gray-800">{selectedPath}</span>
                </div>
                <div className="flex-1 p-4 grid grid-cols-4 lg:grid-cols-5 gap-4 content-start overflow-auto">
                    {currentItems.length === 0 ? (
                        <div className="col-span-full flex flex-col items-center justify-center h-64 text-gray-400">
                            <Folder size={48} strokeWidth={1} className="mb-2 opacity-50"/>
                            <span>Folder is empty</span>
                        </div>
                    ) : (
                        currentItems.map((item, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 group p-2 rounded-xl hover:bg-blue-50 cursor-pointer">
                                <div className="w-16 h-16 flex items-center justify-center text-blue-500">
                                    {item.type === 'folder' && <Folder size={64} fill="#60a5fa" className="text-blue-500" strokeWidth={1} />}
                                    {item.type === 'file' && <FileText size={56} className="text-gray-400" strokeWidth={1} />}
                                    {item.type === 'image' && <ImageIcon size={56} className="text-purple-400" strokeWidth={1} />}
                                </div>
                                <span className="text-sm text-center font-medium text-gray-700 truncate w-full group-hover:text-blue-600">
                                    {item.name}
                                </span>
                            </div>
                        ))
                    )}
                </div>
                <div className="h-8 border-t bg-gray-50 flex items-center px-4 text-xs text-gray-500 justify-between">
                    <span>{currentItems.length} items</span>
                    {/* Fake Storage Bar */}
                    <span className="flex items-center gap-2">
                         Available: 145 GB
                    </span>
                </div>
            </div>
        </div>
    );
};