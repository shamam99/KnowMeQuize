import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizPlayerProps {
  quiz: { creatorName: string; questions: Question[]; quizId: string };
  onBack: () => void;
  onComplete: (playerName: string, score: number) => void;
}

export function QuizPlayer({ quiz, onBack, onComplete }: QuizPlayerProps) {
  const [step, setStep] = useState(0);
  const [playerName, setPlayerName] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<number | null>(null);

  const totalSteps = quiz.questions.length + 1;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step === 0) {
      if (playerName.trim()) {
        setStep(1);
      }
    } else if (step <= quiz.questions.length) {
      if (currentAnswer !== null) {
        const newAnswers = [...answers];
        newAnswers[step - 1] = currentAnswer;
        setAnswers(newAnswers);

        if (step === quiz.questions.length) {
          // Calculate score
          const score = newAnswers.reduce((acc, answer, idx) => {
            return answer === quiz.questions[idx].correctAnswer ? acc + 1 : acc;
          }, 0);
          onComplete(playerName, score);
        } else {
          setStep(step + 1);
          setCurrentAnswer(null);
        }
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      if (step > 1) {
        setCurrentAnswer(answers[step - 2]);
      }
    } else {
      onBack();
    }
  };

  const currentQuestion = step > 0 ? quiz.questions[step - 1] : null;
  const canProceed = step === 0 ? playerName.trim() : currentAnswer !== null;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted mt-2">
            {step === 0 ? "Enter your name" : `Question ${step} of ${quiz.questions.length}`}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 md:p-8 shadow-lg rounded-3xl">
              {step === 0 ? (
                <div className="space-y-6">
                  <div>
                    <h2 className="mb-2">Welcome! 👋</h2>
                    <p className="text-muted">
                      You're about to take {quiz.creatorName}'s quiz. Let's start with your name!
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="player-name">Your Name</Label>
                    <Input
                      id="player-name"
                      placeholder="Enter your name or nickname"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      className="rounded-xl border-2 focus:border-primary"
                      autoFocus
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-secondary mb-2">
                      About {quiz.creatorName}
                    </p>
                    <h2 className="mb-4">{currentQuestion?.question}</h2>
                  </div>

                  <div className="space-y-3">
                    {currentQuestion?.options.map((option, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => setCurrentAnswer(idx)}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                          currentAnswer === idx
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              currentAnswer === idx
                                ? "border-primary bg-primary"
                                : "border-border"
                            }`}
                          >
                            {currentAnswer === idx && (
                              <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                            )}
                          </div>
                          <span>{option}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-4 mt-6">
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex-1 rounded-full py-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6"
          >
            {step === quiz.questions.length ? "Submit" : "Next"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
