import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { ArrowRight, ArrowLeft } from "lucide-react";
import * as React from 'react';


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
            {step === 0 ? "أدخل اسمك" : `السؤال ${step} من ${quiz.questions.length}`}
          </p>
        </div>

        <div className="transition-all duration-300">
          <Card className="p-6 md:p-8 shadow-lg rounded-3xl">
            {step === 0 ? (
              <div className="space-y-6">
                <div>
                  <h2 className="mb-2">مرحباً! 👋</h2>
                  <p className="text-muted">
                    أنت على وشك أخذ اختبار {quiz.creatorName}. لنبدأ باسمك!
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="player-name">اسمك</Label>
                  <Input
                    id="player-name"
                    placeholder="أدخل اسمك أو اسمك المستعار"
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
                    عن {quiz.creatorName}
                  </p>
                  <h2 className="mb-4">{currentQuestion?.question}</h2>
                </div>

                <div className="space-y-3">
                  {currentQuestion?.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentAnswer(idx)}
                      className={`w-full p-4 rounded-xl border-2 text-right transition-all hover:scale-[1.02] active:scale-[0.98] ${
                        currentAnswer === idx
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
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
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="flex gap-4 mt-6">
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex-1 rounded-full py-6"
          >
            <ArrowRight className="w-4 h-4 ml-2" />
            رجوع
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6"
          >
            {step === quiz.questions.length ? "إرسال" : "التالي"}
            <ArrowLeft className="w-4 h-4 mr-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
