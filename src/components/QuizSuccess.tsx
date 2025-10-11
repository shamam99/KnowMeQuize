import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Check, Copy, Share2, BarChart3 } from "lucide-react";
import * as React from 'react';


interface QuizSuccessProps {
  quizId: string;
  creatorName: string;
  onViewDashboard: () => void;
  onCreateAnother: () => void;
}

export function QuizSuccess({ quizId, creatorName, onViewDashboard, onCreateAnother }: QuizSuccessProps) {
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const quizUrl = `${window.location.origin}/?quiz=${quizId}`;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(quizUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `شارك في اختبار ${creatorName}!`,
          text: `كم تعرف ${creatorName} جيداً؟ خذ هذا الاختبار الممتع لتكتشف!`,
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
        <div
          className={`transition-all duration-500 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <Card className="p-8 md:p-12 shadow-2xl rounded-3xl">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Check className="w-10 h-10 text-white" />
            </div>

            <h1 className="text-center mb-2">تم إنشاء الاختبار! 🎉</h1>
            <p className="text-muted text-center mb-8">
              اختبارك جاهز! شاركه مع أصدقائك وشاهد من يعرفك أفضل.
            </p>

            <div className="bg-muted/20 rounded-2xl p-4 mb-6">
              <p className="text-sm text-muted mb-2">رابط اختبارك</p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={quizUrl}
                  readOnly
                  className="flex-1 bg-transparent text-sm truncate outline-none"
                  dir="ltr"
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
                <Share2 className="w-5 h-5 ml-2" />
                مشاركة الاختبار
              </Button>

              <Button
                onClick={onViewDashboard}
                variant="outline"
                className="w-full rounded-full py-6"
              >
                <BarChart3 className="w-5 h-5 ml-2" />
                عرض لوحة التحكم
              </Button>

              <Button
                onClick={onCreateAnother}
                variant="ghost"
                className="w-full rounded-full py-6"
              >
                إنشاء اختبار آخر
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
