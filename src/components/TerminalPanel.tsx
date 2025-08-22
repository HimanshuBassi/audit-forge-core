import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Terminal, Power } from "lucide-react";

export const TerminalPanel = () => {
  const [logs, setLogs] = useState<Array<{ timestamp: Date; message: string; type: 'info' | 'warn' | 'error' | 'success' }>>([]);
  const [isActive, setIsActive] = useState(true);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize with some startup logs
    const initLogs = [
      { timestamp: new Date(), message: "Password Security Lab v2.1.0", type: 'info' as const },
      { timestamp: new Date(), message: "Cryptographic modules loaded", type: 'success' as const },
      { timestamp: new Date(), message: "Security protocols active", type: 'success' as const },
      { timestamp: new Date(), message: "Ready for password analysis", type: 'info' as const },
    ];
    setLogs(initLogs);
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom when new logs are added
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    if (!isActive) return;

    // Simulate periodic system logs
    const interval = setInterval(() => {
      const systemMessages = [
        "System heartbeat: OK",
        "Memory usage: Normal",
        "Security scan: Complete",
        "Hash cache: Cleared",
        "Entropy pool: Refreshed",
        "Rate limiter: Active",
      ];

      const randomMessage = systemMessages[Math.floor(Math.random() * systemMessages.length)];
      const newLog = {
        timestamp: new Date(),
        message: randomMessage,
        type: 'info' as const
      };

      setLogs(prev => [...prev.slice(-19), newLog]); // Keep last 20 logs
    }, 5000 + Math.random() * 10000); // Random interval 5-15 seconds

    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'error': return 'text-status-critical';
      case 'warn': return 'text-status-warning';
      case 'success': return 'text-status-safe';
      default: return 'text-terminal-foreground';
    }
  };

  return (
    <Card className="bg-terminal border-border h-96">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-mono text-muted-foreground flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4" />
            SYSTEM CONSOLE
          </div>
          <button 
            onClick={() => setIsActive(!isActive)}
            className="flex items-center gap-1 text-xs"
          >
            <Power className={`h-3 w-3 ${isActive ? 'text-status-safe' : 'text-status-neutral'}`} />
            <span className={isActive ? 'text-status-safe' : 'text-status-neutral'}>
              {isActive ? 'ACTIVE' : 'PAUSED'}
            </span>
          </button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="bg-terminal border-t border-border h-72 overflow-y-auto font-mono text-xs leading-relaxed">
          <div className="p-3 space-y-1">
            {logs.map((log, index) => (
              <div key={index} className="flex gap-2">
                <span className="text-status-neutral opacity-70 shrink-0">
                  [{formatTime(log.timestamp)}]
                </span>
                <span className={getLogColor(log.type)}>
                  {log.message}
                </span>
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};