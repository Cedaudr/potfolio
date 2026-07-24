import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}
export const TerminalOverlay: React.FC<TerminalOverlayProps> = ({
  isOpen,
  onClose
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
  'Welcome to IREMA-OS v3.0.0',
  'Type "help" for available commands.']
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, [history]);
  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let response = '';
    switch (trimmedCmd) {
      case 'help':
        response =
        'Available commands: about, skills, projects, contact, clear, exit';
        break;
      case 'about':
        document.getElementById('about')?.scrollIntoView({
          behavior: 'smooth'
        });
        response = 'Navigating to About section...';
        setTimeout(onClose, 1000);
        break;
      case 'skills':
        document.getElementById('skills')?.scrollIntoView({
          behavior: 'smooth'
        });
        response = 'Navigating to Skills section...';
        setTimeout(onClose, 1000);
        break;
      case 'projects':
        document.getElementById('projects')?.scrollIntoView({
          behavior: 'smooth'
        });
        response = 'Navigating to Projects section...';
        setTimeout(onClose, 1000);
        break;
      case 'contact':
        document.getElementById('contact')?.scrollIntoView({
          behavior: 'smooth'
        });
        response = 'Navigating to Contact section...';
        setTimeout(onClose, 1000);
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'exit':
        onClose();
        return;
      case '':
        return;
      default:
        response = `Command not found: ${trimmedCmd}. Type "help" for available commands.`;
    }
    setHistory((prev) => [...prev, `guest@irema:~$ ${cmd}`, response]);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };
  return (
    <AnimatePresence>
      {isOpen &&
      <motion.div
        initial={{
          opacity: 0,
          y: -50
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          y: -50
        }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}>
        
          <div
          className="w-full max-w-3xl bg-background border border-neon-green/30 rounded-lg shadow-[0_0_30px_rgba(0,255,159,0.15)] overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}>
          
            <div className="flex items-center justify-between px-4 py-2 bg-neon-green/10 border-b border-neon-green/30">
              <div className="flex items-center gap-2 text-neon-green font-mono text-sm">
                <Terminal size={16} />
                <span>root@irema-terminal</span>
              </div>
              <button
              onClick={onClose}
              className="text-gray-400 hover:text-neon-red transition-colors">
              
                <X size={18} />
              </button>
            </div>
            <div
            className="p-4 h-96 overflow-y-auto font-mono text-sm text-gray-300 flex flex-col gap-2"
            onClick={() => inputRef.current?.focus()}>
            
              {history.map((line, i) =>
            <div
              key={i}
              className={line.startsWith('guest@') ? 'text-neon-blue' : ''}>
              
                  {line}
                </div>
            )}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-neon-green">guest@irema:~$</span>
                <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none text-gray-300 font-mono"
                autoFocus
                autoComplete="off"
                spellCheck="false" />
              
              </div>
              <div ref={bottomRef} />
            </div>
          </div>
        </motion.div>
      }
    </AnimatePresence>);

};