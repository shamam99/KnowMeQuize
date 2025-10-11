import * as React from 'react';
import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { QuizCreator } from "./components/QuizCreator";
import { QuizPlayer } from "./components/QuizPlayer";
import { Results } from "./components/Results";
import { QuizSuccess } from "./components/QuizSuccess";
import { Dashboard } from "./components/Dashboard";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Quiz {
  creatorName: string;
  questions: Question[];
  quizId: string;
}

interface PlayerScore {
  name: string;
  score: number;
  percentage: number;
  timestamp: string;
}

type Screen =
  | "home"
  | "create"
  | "success"
  | "play"
  | "results"
  | "dashboard"
  | "enter-link";

// Suppress WASM errors from Figma's infrastructure
if (typeof window !== 'undefined') {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    const errorString = args.join(' ');
    // Filter out WASM-related errors from Figma's devtools
    if (
      errorString.includes('wasm') ||
      errorString.includes('WASM') ||
      errorString.includes('devtools_worker')
    ) {
      return;
    }
    originalError.apply(console, args);
  };
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [playerName, setPlayerName] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [quizzes, setQuizzes] = useState<Record<string, Quiz>>({});
  const [scores, setScores] = useState<Record<string, PlayerScore[]>>({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedQuizzes = localStorage.getItem("knowme-quizzes");
      const savedScores = localStorage.getItem("knowme-scores");
      
      if (savedQuizzes) {
        try {
          const parsed = JSON.parse(savedQuizzes);
          if (parsed && typeof parsed === 'object') {
            setQuizzes(parsed);
          }
        } catch {
          localStorage.removeItem("knowme-quizzes");
        }
      }
      
      if (savedScores) {
        try {
          const parsed = JSON.parse(savedScores);
          if (parsed && typeof parsed === 'object') {
            setScores(parsed);
          }
        } catch {
          localStorage.removeItem("knowme-scores");
        }
      }

      // Check for quiz ID in URL
      try {
        const params = new URLSearchParams(window.location.search);
        const quizId = params.get("quiz");
        
        if (quizId && savedQuizzes) {
          const allQuizzes = JSON.parse(savedQuizzes);
          if (allQuizzes && allQuizzes[quizId]) {
            setCurrentQuiz(allQuizzes[quizId]);
            setScreen("play");
          }
        }
      } catch {
        // Silently handle URL parsing errors
      }
    } catch {
      // Silently handle any initialization errors
    }
  }, []);

  const handleQuizCreated = (quiz: Quiz) => {
    try {
      const newQuizzes = { ...quizzes, [quiz.quizId]: quiz };
      setQuizzes(newQuizzes);
      
      try {
        localStorage.setItem("knowme-quizzes", JSON.stringify(newQuizzes));
      } catch {
        // Silently handle storage errors
      }
      
      setCurrentQuiz(quiz);
      setScreen("success");
    } catch {
      // Silently handle creation errors
    }
  };

  const handleQuizComplete = (name: string, score: number) => {
    if (!currentQuiz) return;

    try {
      const playerScore: PlayerScore = {
        name,
        score,
        percentage: (score / currentQuiz.questions.length) * 100,
        timestamp: new Date().toISOString(),
      };

      const newScores = {
        ...scores,
        [currentQuiz.quizId]: [
          ...(scores[currentQuiz.quizId] || []),
          playerScore,
        ],
      };
      
      setScores(newScores);
      
      try {
        localStorage.setItem("knowme-scores", JSON.stringify(newScores));
      } catch {
        // Silently handle storage errors
      }

      setPlayerName(name);
      setPlayerScore(score);
      setScreen("results");
    } catch {
      // Silently handle completion errors
    }
  };

  const handleViewDashboard = () => {
    setScreen("dashboard");
  };

  const resetToHome = () => {
    try {
      setScreen("home");
      setCurrentQuiz(null);
      setPlayerName("");
      setPlayerScore(0);
      window.history.pushState({}, "", window.location.pathname);
    } catch {
      setScreen("home");
    }
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl" lang="ar">
      <Header
        onCreateQuiz={() => {
          setCurrentQuiz(null);
          setScreen("create");
        }}
        showCreateButton={screen === "home"}
      />

      {screen === "home" && (
        <Hero
          onCreateQuiz={() => setScreen("create")}
          onPlayQuiz={() => setScreen("enter-link")}
        />
      )}

      {screen === "create" && (
        <QuizCreator
          onBack={resetToHome}
          onQuizCreated={handleQuizCreated}
        />
      )}

      {screen === "success" && currentQuiz && (
        <QuizSuccess
          quizId={currentQuiz.quizId}
          creatorName={currentQuiz.creatorName}
          onViewDashboard={handleViewDashboard}
          onCreateAnother={() => setScreen("create")}
        />
      )}

      {screen === "play" && currentQuiz && (
        <QuizPlayer
          quiz={currentQuiz}
          onBack={resetToHome}
          onComplete={handleQuizComplete}
        />
      )}

      {screen === "results" && currentQuiz && (
        <Results
          playerName={playerName}
          score={playerScore}
          totalQuestions={currentQuiz.questions.length}
          creatorName={currentQuiz.creatorName}
          onCreateOwn={() => setScreen("create")}
        />
      )}

      {screen === "dashboard" && currentQuiz && (
        <Dashboard
          creatorName={currentQuiz.creatorName}
          totalQuestions={currentQuiz.questions.length}
          players={scores[currentQuiz.quizId] || []}
          onBack={() => setScreen("success")}
        />
      )}

      {screen === "enter-link" && (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-md mx-auto w-full">
            <div className="bg-card p-8 rounded-3xl shadow-lg text-center">
              <h2 className="mb-4">أدخل رابط الاختبار</h2>
              <p className="text-muted mb-6">
                الصق رابط اختبار صديقك أو معرف الاختبار للبدء!
              </p>
              <p className="text-sm text-muted">
                روابط الاختبارات تبدو هكذا: {window.location.origin}
                /?quiz=abc123
              </p>
              <button
                onClick={resetToHome}
                className="mt-6 text-primary hover:underline"
              >
                العودة للرئيسية
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
