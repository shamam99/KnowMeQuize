import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Check, Copy, Share2, BarChart3 } from "lucide-react";
import { useState } from "react";

interface QuizSuccessProps {
  quizId: string;
  creatorName: string;
  onViewDashboard: () => void;
  onCreateAnother: () => void;
}

export function QuizSuccess({ quizId, creatorName, onViewDashboard, onCreateAnother }: QuizSuccessProps) {
  const [copied, setCopied] = useState(false);
  const quizUrl = `${window.location.origin}/?quiz=${quizId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(quizUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Take ${creatorName}'s Quiz!`,
          text: `How well do you know ${creatorName}? Take this fun quiz to find out!`,
          url: quizUrl,
        });
      } catch (err) {
        console.log("Share canceled");
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <Card className="p-8 md:p-12 shadow-2xl rounded-3xl">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-center mb-2">Quiz Created! 🎉</h1>
            <p className="text-muted text-center mb-8">
              Your quiz is ready! Share it with friends and see who knows you best.
            </p>

            <div className="bg-muted/20 rounded-2xl p-4 mb-6">
              <p className="text-sm text-muted mb-2">Your Quiz Link</p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={quizUrl}
                  readOnly
                  className="flex-1 bg-transparent text-sm truncate outline-none"
                />
                <Button
                  onClick={handleCopy}
                  size="sm"
                  variant="ghost"
                  className="shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleShare}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Share Quiz
              </Button>

              <Button
                onClick={onViewDashboard}
                variant="outline"
                className="w-full rounded-full py-6"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                View Dashboard
              </Button>

              <Button
                onClick={onCreateAnother}
                variant="ghost"
                className="w-full rounded-full py-6"
              >
                Create Another Quiz
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
