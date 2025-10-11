import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowRight, Trophy, Users, Target } from "lucide-react";
import { Badge } from "./ui/badge";
import * as React from 'react';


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
  const [isVisible, setIsVisible] = useState(false);
  
  const averageScore =
    players.length > 0
      ? players.reduce((acc, p) => acc + p.percentage, 0) / players.length
      : 0;

  const topPlayer = players.length > 0 ? [...players].sort((a, b) => b.score - a.score)[0] : null;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-6 rounded-full"
        >
          <ArrowRight className="w-4 h-4 ml-2" />
          رجوع
        </Button>

        <div
          className={`transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="mb-8">
            <h1 className="mb-2">لوحة تحكم اختبار {creatorName}</h1>
            <p className="text-muted">شاهد كيف يعرفك أصدقاؤك جيداً!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted">إجمالي اللاعبين</p>
                  <p className="text-2xl">{players.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted">متوسط النتيجة</p>
                  <p className="text-2xl">{averageScore.toFixed(0)}%</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted">أعلى نتيجة</p>
                  <p className="text-2xl">
                    {topPlayer ? `${topPlayer.score}/${totalQuestions}` : "-"}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 rounded-2xl shadow-md">
            <h2 className="mb-4">لوحة المتصدرين</h2>
            {players.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted">لم يأخذ أحد اختبارك بعد!</p>
                <p className="text-sm text-muted mt-2">شارك رابط اختبارك للبدء</p>
              </div>
            ) : (
              <div className="space-y-3">
                {[...players]
                  .sort((a, b) => b.score - a.score)
                  .map((player, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-4 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors"
                      style={{
                        animationDelay: `${idx * 100}ms`,
                        animation: isVisible ? 'fadeInRight 0.5s ease-out forwards' : 'none'
                      }}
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
                          {new Date(player.timestamp).toLocaleDateString('ar-EG')}
                        </p>
                      </div>
                      <div className="text-left">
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
                    </div>
                  ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
