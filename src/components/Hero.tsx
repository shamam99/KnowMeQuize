import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Users, Plus, ArrowLeft } from "lucide-react";
import * as React from 'react';


interface HeroProps {
  onCreateQuiz: () => void;
  onPlayQuiz: () => void;
}

export function Hero({ onCreateQuiz, onPlayQuiz }: HeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl mx-auto text-center">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <h1 className="text-4xl md:text-6xl mb-6 text-foreground">
            كم يعرفك أصدقاؤك جيداً؟
          </h1>
          <p className="text-lg md:text-xl text-muted mb-12 max-w-xl mx-auto">
            أنشئ اختباراً ممتعاً عن نفسك، شاركه مع أصدقائك، واكتشف من يعرفك أفضل!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={onCreateQuiz}
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="w-5 h-5 ml-2" />
              أنشئ اختبارك
            </Button>
            <Button
              onClick={onPlayQuiz}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto rounded-full px-8 py-6 border-2 hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all"
            >
              <Users className="w-5 h-5 ml-2" />
              العب باستخدام رابط
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>
          </div>
        </div>

        <div
          className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">✍️</span>
            </div>
            <h3 className="mb-2">أنشئ</h3>
            <p className="text-muted">اصنع 10 أسئلة ممتعة عن نفسك</p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">🔗</span>
            </div>
            <h3 className="mb-2">شارك</h3>
            <p className="text-muted">أرسل الرابط لأصدقائك</p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="mb-2">اكتشف</h3>
            <p className="text-muted">شاهد من يعرفك أفضل</p>
          </div>
        </div>
      </div>
    </div>
  );
}
