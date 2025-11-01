import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface SafetyScoreProps {
  score: number;
  distance?: number;
  duration?: number;
}

const SafetyScore = ({ score, distance, duration }: SafetyScoreProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 75) return 'Safe Route';
    if (score >= 50) return 'Moderate Risk';
    return 'High Risk';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 75) return <CheckCircle className="h-6 w-6" />;
    if (score >= 50) return <AlertTriangle className="h-6 w-6" />;
    return <Shield className="h-6 w-6" />;
  };

  const formatDistance = (meters: number) => {
    if (meters < 1000) return `${Math.round(meters)}m`;
    return `${(meters / 1000).toFixed(1)}km`;
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm shadow-elevated border-2 border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow hover:-translate-y-1">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${score >= 75 ? 'from-success/20 to-success/10' : score >= 50 ? 'from-warning/20 to-warning/10' : 'from-destructive/20 to-destructive/10'} ${getScoreColor(score)} animate-pulse`}>
              {getScoreIcon(score)}
            </div>
            <div>
              <h3 className="font-bold text-xl">Safety Score</h3>
              <p className={`text-sm font-semibold ${getScoreColor(score)} flex items-center gap-1`}>
                {score >= 75 ? '✅' : score >= 50 ? '⚠️' : '🚨'} {getScoreLabel(score)}
              </p>
            </div>
          </div>
          <div className={`text-5xl font-bold ${getScoreColor(score)} drop-shadow-lg`}>
            {score}
          </div>
        </div>

        <Progress value={score} className="h-3 shadow-inner" />

        {(distance !== undefined || duration !== undefined) && (
          <div className="flex justify-between text-sm text-muted-foreground pt-3 border-t-2 border-border/30">
            {distance !== undefined && (
              <div className="flex items-center gap-2 bg-muted/30 px-3 py-2 rounded-lg">
                <span className="text-lg">📏</span>
                <div>
                  <span className="font-semibold">Distance:</span>{' '}
                  <span className="font-bold text-foreground">{formatDistance(distance)}</span>
                </div>
              </div>
            )}
            {duration !== undefined && (
              <div className="flex items-center gap-2 bg-muted/30 px-3 py-2 rounded-lg">
                <span className="text-lg">⏱️</span>
                <div>
                  <span className="font-semibold">Est. Time:</span>{' '}
                  <span className="font-bold text-foreground">{formatDuration(duration)}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default SafetyScore;
