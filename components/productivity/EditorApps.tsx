import React, { useState, useEffect, useRef } from 'react';
import { Play, Save, Folder, Plus, X } from 'lucide-react';

// --- Terminal (Simulated Python) ---
export const TerminalApp = () => {
  const [history, setHistory] = useState<string[]>(["Nebula OS v1.0.2 [Python 3.10 Simulated Shell]", "Type 'help' for commands."]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    let response = "";

    if (trimmed === "") return;

    // Simple mock python interpreter logic
    if (trimmed.startsWith("print(")) {
      response = trimmed.slice(6, -1).replace(/["']/g, "");
    } else if (trimmed.startsWith("def ")) {
      response = "... function definition recognized (mock)";
    } else if (trimmed === "help") {
      response = "Available: print(), arithmetic (2+2), clear, help, exit";
    } else if (trimmed === "clear") {
      setHistory([]);
      return;
    } else if (!isNaN(Number(trimmed.charAt(0)))) {
      try {
        // eslint-disable-next-line no-eval
        response = eval(trimmed).toString();
      } catch {
        response = `SyntaxError: invalid syntax`;
      }
    } else {
        response = `NameError: name '${trimmed.split(' ')[0]}' is not defined`;
    }

    setHistory(prev => [...prev, `>>> ${cmd}`, response]);
  };

  return (
    <div className="h-full bg-[#1e1e1e] text-green-400 font-mono text-sm p-4 overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-1">
        {history.map((line, i) => (
          <div key={i} className={line.startsWith(">>>") ? "text-white mt-2" : "text-green-400"}>{line}</div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-700">
        <span className="text-blue-400">➜</span>
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              executeCommand(input);
              setInput("");
            }
          }}
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-600"
          placeholder="Enter Python code..."
          autoFocus
        />
      </div>
    </div>
  );
};

// --- Simple Text Edit ---
export const TextEditApp = () => {
  const [content, setContent] = useState("Welcome to TextEdit.\n\nStart typing your notes here...");
  
  return (
    <div className="h-full flex flex-col">
      <div className="h-10 border-b flex items-center px-2 gap-2 bg-gray-50">
        <button className="p-1 hover:bg-gray-200 rounded"><Save size={16} className="text-gray-600"/></button>
        <div className="h-4 w-px bg-gray-300 mx-1"></div>
        <select className="bg-transparent text-sm text-gray-700 outline-none">
          <option>Helvetica Neue</option>
          <option>Inter</option>
          <option>Times New Roman</option>
        </select>
      </div>
      <textarea 
        className="flex-1 w-full p-6 outline-none resize-none font-sans text-gray-800 text-base leading-relaxed"
        value={content}
        onChange={e => setContent(e.target.value)}
      />
    </div>
  );
};

// --- Code Studio (VS Code-like) ---
export const CodeStudioApp = () => {
  const [code, setCode] = useState(`// Welcome to Code Studio
function greet(name) {
  return "Hello, " + name + "!";
}

const user = "Developer";
console.log(greet(user));
`);
  
  const lines = code.split('\n').length;

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] text-gray-300">
      <div className="h-9 bg-[#2d2d2d] flex items-center px-4 justify-between select-none">
        <span className="text-xs text-blue-400 font-mono">main.js</span>
        <div className="flex items-center gap-3">
          <Play size={14} className="text-green-500 cursor-pointer hover:text-green-400" />
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        {/* Line Numbers */}
        <div className="w-10 bg-[#1e1e1e] border-r border-[#333] flex flex-col items-end pr-2 py-4 text-xs text-gray-600 font-mono select-none">
          {Array.from({ length: lines }).map((_, i) => (
            <div key={i} className="h-5">{i + 1}</div>
          ))}
        </div>
        {/* Editor Area */}
        <textarea
          spellCheck={false}
          className="flex-1 bg-[#1e1e1e] text-[#d4d4d4] p-4 font-mono text-sm outline-none resize-none leading-5"
          value={code}
          onChange={e => setCode(e.target.value)}
          style={{ tabSize: 2 }}
        />
      </div>
      <div className="h-6 bg-[#007acc] text-white flex items-center px-3 text-xs gap-4">
        <span>master*</span>
        <span>JavaScript</span>
        <span className="ml-auto">Ln {lines}, Col 1</span>
      </div>
    </div>
  );
};
