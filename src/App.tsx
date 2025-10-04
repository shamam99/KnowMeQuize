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

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [playerName, setPlayerName] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [quizzes, setQuizzes] = useState<Record<string, Quiz>>({});
  const [scores, setScores] = useState<Record<string, PlayerScore[]>>({});

  // Load from localStorage on mount
  useEffect(() => {
    const savedQuizzes = localStorage.getItem("knowme-quizzes");
    const savedScores = localStorage.getItem("knowme-scores");
    if (savedQuizzes) setQuizzes(JSON.parse(savedQuizzes));
    if (savedScores) setScores(JSON.parse(savedScores));

    // Check for quiz ID in URL
    const params = new URLSearchParams(window.location.search);
    const quizId = params.get("quiz");
    if (quizId) {
      const savedQuizzes = localStorage.getItem("knowme-quizzes");
      if (savedQuizzes) {
        const allQuizzes = JSON.parse(savedQuizzes);
        if (allQuizzes[quizId]) {
          setCurrentQuiz(allQuizzes[quizId]);
          setScreen("play");
        }
      }
    }
  }, []);

  const handleQuizCreated = (quiz: Quiz) => {
    const newQuizzes = { ...quizzes, [quiz.quizId]: quiz };
    setQuizzes(newQuizzes);
    localStorage.setItem("knowme-quizzes", JSON.stringify(newQuizzes));
    setCurrentQuiz(quiz);
    setScreen("success");
  };

  const handleQuizComplete = (name: string, score: number) => {
    if (!currentQuiz) return;

    const playerScore: PlayerScore = {
      name,
      score,
      percentage: (score / currentQuiz.questions.length) * 100,
      timestamp: new Date().toISOString(),
    };

    const newScores = {
      ...scores,
      [currentQuiz.quizId]: [...(scores[currentQuiz.quizId] || []), playerScore],
    };
    setScores(newScores);
    localStorage.setItem("knowme-scores", JSON.stringify(newScores));

    setPlayerName(name);
    setPlayerScore(score);
    setScreen("results");
  };

  const handleViewDashboard = () => {
    setScreen("dashboard");
  };

  const resetToHome = () => {
    setScreen("home");
    setCurrentQuiz(null);
    setPlayerName("");
    setPlayerScore(0);
    window.history.pushState({}, "", window.location.pathname);
  };

  return (
    <div className="min-h-screen bg-background">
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
        <QuizCreator onBack={resetToHome} onQuizCreated={handleQuizCreated} />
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
              <h2 className="mb-4">Enter Quiz Link</h2>
              <p className="text-muted mb-6">
                Paste your friend's quiz link or quiz ID to get started!
              </p>
              <p className="text-sm text-muted">
                Quiz links look like: {window.location.origin}/?quiz=abc123
              </p>
              <button
                onClick={resetToHome}
                className="mt-6 text-primary hover:underline"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
