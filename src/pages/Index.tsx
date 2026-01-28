import { motion } from "framer-motion";
import { Shield, Zap } from "lucide-react";
import CreditCardQuiz from "@/components/quiz/CreditCardQuiz";
import revolutLogo from "@/assets/revolut-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-6xl mx-auto flex items-center justify-center sm:justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-center items-center gap-3"
            >
              <img
                src="/revolut.png"
                className="w-40 filter invert brightness-500"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden sm:flex items-center gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Rápido</span>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="px-4 py-8 md:py-16">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="text-foreground">Descubra o </span>
                <span className="gradient-text">cartão ideal</span>
                <span className="text-foreground"> para si</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Responda a algumas perguntas rápidas e encontre o cartão Revolut
                perfeito para o seu estilo de vida.
              </p>
            </motion.div>

            {/* Quiz Container */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-3xl p-6 md:p-10 max-w-2xl mx-auto"
            >
              <CreditCardQuiz />
            </motion.div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-8 px-4 text-center text-sm text-muted-foreground">
          <p className="mt-1">© 2026 Revolut. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
