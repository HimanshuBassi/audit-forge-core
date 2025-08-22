import { useState } from "react";
import { SecurityHeader } from "@/components/SecurityHeader";
import { PasswordAuditCard } from "@/components/PasswordAuditCard";
import { HashBenchCard } from "@/components/HashBenchCard";
import { BreachCheckCard } from "@/components/BreachCheckCard";
import { TerminalPanel } from "@/components/TerminalPanel";
import { ActivityFeed } from "@/components/ActivityFeed";
import { StatusIndicators } from "@/components/StatusIndicators";

const Index = () => {
  const [auditHistory, setAuditHistory] = useState<any[]>([]);

  const handleAuditComplete = (result: any) => {
    setAuditHistory(prev => [{
      id: Date.now(),
      timestamp: new Date(),
      type: 'audit',
      score: result.score,
      verdict: result.verdict,
      ...result
    }, ...prev.slice(0, 9)]);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Grid background pattern */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
               `,
               backgroundSize: '20px 20px'
             }} 
        />
      </div>
      
      <div className="relative z-10 p-6">
        {/* Header */}
        <SecurityHeader />
        
        {/* Status Bar */}
        <StatusIndicators />
        
        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-4 mt-6">
          {/* Left Column - Main Cards */}
          <div className="col-span-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <PasswordAuditCard onAuditComplete={handleAuditComplete} />
              <HashBenchCard />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <BreachCheckCard />
              <ActivityFeed auditHistory={auditHistory} />
            </div>
          </div>
          
          {/* Right Column - Terminal */}
          <div className="col-span-4">
            <TerminalPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;