import { Button } from "./ui/button";
import { motion } from "motion/react";
import { Users, Plus, ArrowRight } from "lucide-react";

interface HeroProps {
  onCreateQuiz: () => void;
  onPlayQuiz: () => void;
}

export function Hero({ onCreateQuiz, onPlayQuiz }: HeroProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl mb-6 text-foreground">
            How well do your friends know you?
          </h1>
          <p className="text-lg md:text-xl text-muted mb-12 max-w-xl mx-auto">
            Create a fun quiz about yourself, share it with friends, and see who knows you best!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={onCreateQuiz}
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your Quiz
            </Button>
            <Button
              onClick={onPlayQuiz}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto rounded-full px-8 py-6 border-2 hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all"
            >
              <Users className="w-5 h-5 mr-2" />
              Play with a Link
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">✍️</span>
            </div>
            <h3 className="mb-2">Create</h3>
            <p className="text-muted">Make 10 fun questions about yourself</p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">🔗</span>
            </div>
            <h3 className="mb-2">Share</h3>
            <p className="text-muted">Send the link to your friends</p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="mb-2">Discover</h3>
            <p className="text-muted">See who knows you best</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
