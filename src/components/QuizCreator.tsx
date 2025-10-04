import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { ArrowLeft, ArrowRight, Check, Plus, Trash2 } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizCreatorProps {
  onBack: () => void;
  onQuizCreated: (quiz: { creatorName: string; questions: Question[]; quizId: string }) => void;
}

export function QuizCreator({ onBack, onQuizCreated }: QuizCreatorProps) {
  const [step, setStep] = useState(0);
  const [creatorName, setCreatorName] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
  ]);

  const totalSteps = 11; // Name + 10 questions
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step === 0) {
      if (creatorName.trim()) {
        setStep(1);
      }
    } else if (step <= 10) {
      const currentQuestion = questions[step - 1];
      if (
        currentQuestion.question.trim() &&
        currentQuestion.options.every((opt) => opt.trim())
      ) {
        if (step < 10) {
          if (step === questions.length) {
            setQuestions([
              ...questions,
              { question: "", options: ["", "", "", ""], correctAnswer: 0 },
            ]);
          }
          setStep(step + 1);
        } else {
          // Generate quiz
          const quizId = Math.random().toString(36).substring(7);
          onQuizCreated({ creatorName, questions, quizId });
        }
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const newQuestions = [...questions];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    setQuestions(newQuestions);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const newQuestions = [...questions];
    const newOptions = [...newQuestions[questionIndex].options];
    newOptions[optionIndex] = value;
    newQuestions[questionIndex] = { ...newQuestions[questionIndex], options: newOptions };
    setQuestions(newQuestions);
  };

  const currentQuestion = step > 0 ? questions[step - 1] : null;
  const canProceed =
    step === 0
      ? creatorName.trim()
      : currentQuestion?.question.trim() && currentQuestion?.options.every((opt) => opt.trim());

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted mt-2">
            Step {step + 1} of {totalSteps}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 md:p-8 shadow-lg rounded-3xl">
              {step === 0 ? (
                <div className="space-y-6">
                  <div>
                    <h2 className="mb-2">What's your name?</h2>
                    <p className="text-muted">Let your friends know who created this quiz</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="creator-name">Your Name</Label>
                    <Input
                      id="creator-name"
                      placeholder="Enter your name"
                      value={creatorName}
                      onChange={(e) => setCreatorName(e.target.value)}
                      className="rounded-xl border-2 focus:border-primary"
                      autoFocus
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h2 className="mb-2">Question {step}</h2>
                    <p className="text-muted">Create a multiple choice question</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="question">Question</Label>
                    <Input
                      id="question"
                      placeholder="What's my favorite...?"
                      value={currentQuestion?.question || ""}
                      onChange={(e) => updateQuestion(step - 1, "question", e.target.value)}
                      className="rounded-xl border-2 focus:border-primary"
                      autoFocus
                    />
                  </div>

                  <div className="space-y-4">
                    <Label>Answer Options</Label>
                    <RadioGroup
                      value={currentQuestion?.correctAnswer.toString() || "0"}
                      onValueChange={(value) =>
                        updateQuestion(step - 1, "correctAnswer", parseInt(value))
                      }
                    >
                      {currentQuestion?.options.map((option, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                          <Input
                            placeholder={`Option ${idx + 1}`}
                            value={option}
                            onChange={(e) => updateOption(step - 1, idx, e.target.value)}
                            className="flex-1 rounded-xl border-2 focus:border-primary"
                          />
                        </div>
                      ))}
                    </RadioGroup>
                    <p className="text-sm text-muted">
                      Select the correct answer by clicking the radio button
                    </p>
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
            {step === 10 ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Create Quiz
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
