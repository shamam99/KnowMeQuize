import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Trophy, Star, Sparkles } from "lucide-react";
import * as React from 'react';


interface ResultsProps {
  playerName: string;
  score: number;
  totalQuestions: number;
  creatorName: string;
  onCreateOwn: () => void;
}

export function Results({ playerName, score, totalQuestions, creatorName, onCreateOwn }: ResultsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const percentage = (score / totalQuestions) * 100;

  useEffect(() => {
    // Trigger animations without canvas/confetti
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const getMessage = () => {
    if (percentage === 100) return "نتيجة مثالية! 🎉";
    if (percentage >= 80) return "رائع! أنت تعرفهم جيداً! 🌟";
    if (percentage >= 60) return "أداء جيد! 👏";
    if (percentage >= 40) return "ليس سيئاً! 👍";
    return "حظ أفضل في المرة القادمة! 💪";
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md mx-auto w-full">
        <div
          className={`transition-all duration-500 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <Card className="p-8 md:p-12 shadow-2xl rounded-3xl text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Trophy className="w-10 h-10 text-white" />
            </div>

            <h1 className="mb-2">{getMessage()}</h1>
            <p className="text-muted mb-8">
              مرحباً {playerName}! هذا مدى معرفتك بـ {creatorName}
            </p>

            <div className="mb-8">
              <div className="text-6xl mb-4">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {score}/{totalQuestions}
                </span>
              </div>
              <p className="text-muted">إجابات صحيحة</p>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-5 h-5 text-secondary fill-secondary" />
                <span>نتيجتك</span>
                <Star className="w-5 h-5 text-secondary fill-secondary" />
              </div>
              <p className="text-3xl">{percentage.toFixed(0)}%</p>
            </div>

            <Button
              onClick={onCreateOwn}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-full py-6 shadow-lg"
            >
              <Sparkles className="w-5 h-5 ml-2" />
              أنشئ اختبارك الخاص
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
