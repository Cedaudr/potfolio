import React, { useEffect, useState } from 'react';
export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      const currentProgress = Math.round(Number(scroll) * 100);
      setProgress(currentProgress);
      // Generate fake logs based on scroll
      const newLogs = [];
      if (currentProgress > 10) newLogs.push('[OK] Loaded User Profile');
      if (currentProgress > 30) newLogs.push('[OK] Initialized Skill Matrix');
      if (currentProgress > 50) newLogs.push('[OK] Decrypted Project Files');
      if (currentProgress > 70) newLogs.push('[OK] Parsed Experience Log');
      if (currentProgress > 90)
      newLogs.push('[OK] Established Secure Connection');
      setLogs(newLogs);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-2 pointer-events-none mix-blend-difference">
      <div className="font-mono text-xs text-neon-green mb-2">
        SYS_BOOT: {progress}%
      </div>
      <div className="h-48 w-[1px] bg-white/20 relative">
        <div
          className="absolute top-0 left-0 w-full bg-neon-green shadow-[0_0_10px_#00ff9f] transition-all duration-100"
          style={{
            height: `${progress}%`
          }} />
        
      </div>
      <div className="mt-4 flex flex-col gap-1 items-end text-[10px] font-mono text-gray-500 opacity-50 w-48 text-right">
        {logs.map((log, i) =>
        <div key={i} className="animate-pulse">
            {log}
          </div>
        )}
      </div>
    </div>);

};