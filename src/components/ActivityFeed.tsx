import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Clock, Shield, Cpu } from "lucide-react";

interface AuditHistoryItem {
  id: number;
  timestamp: Date;
  type: 'audit' | 'hash' | 'breach';
  score?: number;
  verdict?: string;
  hashTime?: number;
  breached?: boolean;
}

interface ActivityFeedProps {
  auditHistory: AuditHistoryItem[];
}

export const ActivityFeed = ({ auditHistory }: ActivityFeedProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'audit': return <Shield className="h-3 w-3" />;
      case 'hash': return <Cpu className="h-3 w-3" />;
      case 'breach': return <Activity className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-status-safe";
    if (score >= 70) return "text-primary";
    if (score >= 50) return "text-accent";
    if (score >= 30) return "text-status-warning";
    return "text-status-critical";
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-mono text-muted-foreground flex items-center gap-2">
          <Activity className="h-4 w-4" />
          ACTIVITY FEED
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {auditHistory.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-xs">
            No activity yet. Run a password audit to see results here.
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {auditHistory.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div className="text-muted-foreground">
                    {getActivityIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        {formatTime(item.timestamp)}
                      </span>
                      <Badge 
                        variant="outline" 
                        className="text-xs font-mono px-1 py-0"
                      >
                        {item.type.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-xs text-foreground mt-1">
                      {item.type === 'audit' && item.score !== undefined && (
                        <div className="flex items-center gap-2">
                          <span>Password audit completed</span>
                          <span className={`font-mono font-bold ${getScoreColor(item.score)}`}>
                            {item.score}/100
                          </span>
                          {item.verdict && (
                            <Badge 
                              className={`text-xs ${getScoreColor(item.score)}`}
                            >
                              {item.verdict}
                            </Badge>
                          )}
                        </div>
                      )}
                      {item.type === 'hash' && item.hashTime && (
                        <div>
                          Hash benchmark: {item.hashTime}ms
                        </div>
                      )}
                      {item.type === 'breach' && (
                        <div className={item.breached ? 'text-status-critical' : 'text-status-safe'}>
                          Breach check: {item.breached ? 'Found in breaches' : 'Clean'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};