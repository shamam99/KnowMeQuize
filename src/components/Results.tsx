import { useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Trophy, Star, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface ResultsProps {
  playerName: string;
  score: number;
  totalQuestions: number;
  creatorName: string;
  onCreateOwn: () => void;
}

export function Results({ playerName, score, totalQuestions, creatorName, onCreateOwn }: ResultsProps) {
  const percentage = (score / totalQuestions) * 100;

  useEffect(() => {
    // Trigger confetti
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const getMessage = () => {
    if (percentage === 100) return "Perfect Score! 🎉";
    if (percentage >= 80) return "Amazing! You know them well! 🌟";
    if (percentage >= 60) return "Good job! 👏";
    if (percentage >= 40) return "Not bad! 👍";
    return "Better luck next time! 💪";
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <Card className="p-8 md:p-12 shadow-2xl rounded-3xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Trophy className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="mb-2">{getMessage()}</h1>
            <p className="text-muted mb-8">
              Hey {playerName}! Here's how well you know {creatorName}
            </p>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 150 }}
              className="mb-8"
            >
              <div className="text-6xl mb-4">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {score}/{totalQuestions}
                </span>
              </div>
              <p className="text-muted">Correct Answers</p>
            </motion.div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-5 h-5 text-secondary fill-secondary" />
                <span>Your Score</span>
                <Star className="w-5 h-5 text-secondary fill-secondary" />
              </div>
              <p className="text-3xl">{percentage.toFixed(0)}%</p>
            </div>

            <Button
              onClick={onCreateOwn}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-full py-6 shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Create Your Own Quiz
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
