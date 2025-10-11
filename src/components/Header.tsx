import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import * as React from 'react';


interface HeaderProps {
  onCreateQuiz: () => void;
  showCreateButton?: boolean;
}

export function Header({ onCreateQuiz, showCreateButton = true }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="text-xl">اعرفني 🎉</span>
        </div>
        {showCreateButton && (
          <Button
            onClick={onCreateQuiz}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6"
          >
            إنشاء اختبار
          </Button>
        )}
      </div>
    </header>
  );
}
