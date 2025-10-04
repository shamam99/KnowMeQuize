import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, Trophy, Users, Target } from "lucide-react";
import { Badge } from "./ui/badge";

interface PlayerScore {
  name: string;
  score: number;
  percentage: number;
  timestamp: string;
}

interface DashboardProps {
  creatorName: string;
  totalQuestions: number;
  players: PlayerScore[];
  onBack: () => void;
}

export function Dashboard({ creatorName, totalQuestions, players, onBack }: DashboardProps) {
  const averageScore =
    players.length > 0
      ? players.reduce((acc, p) => acc + p.percentage, 0) / players.length
      : 0;

  const topPlayer = players.length > 0 ? [...players].sort((a, b) => b.score - a.score)[0] : null;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-6 rounded-full"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <h1 className="mb-2">{creatorName}'s Quiz Dashboard</h1>
            <p className="text-muted">See how well your friends know you!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6 rounded-2xl shadow-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted">Total Players</p>
                  <p className="text-2xl">{players.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl shadow-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted">Average Score</p>
                  <p className="text-2xl">{averageScore.toFixed(0)}%</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl shadow-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted">Top Score</p>
                  <p className="text-2xl">
                    {topPlayer ? `${topPlayer.score}/${totalQuestions}` : "-"}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 rounded-2xl shadow-md">
            <h2 className="mb-4">Leaderboard</h2>
            {players.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted">No one has taken your quiz yet!</p>
                <p className="text-sm text-muted mt-2">Share your quiz link to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {[...players]
                  .sort((a, b) => b.score - a.score)
                  .map((player, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-muted/20 rounded-xl"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
                        {idx === 0 ? (
                          <Trophy className="w-5 h-5 text-white" />
                        ) : (
                          <span className="text-white">#{idx + 1}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate">{player.name}</p>
                        <p className="text-sm text-muted">
                          {new Date(player.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="mb-1">
                          {player.score}/{totalQuestions}
                        </p>
                        <Badge
                          variant={player.percentage >= 80 ? "default" : "secondary"}
                          className="rounded-full"
                        >
                          {player.percentage.toFixed(0)}%
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
