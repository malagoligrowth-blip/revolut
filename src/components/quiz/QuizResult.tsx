import { motion } from "framer-motion";
import { CreditCard, Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CardRecommendation {
  name: string;
  tier: "Standard" | "Plus" | "Premium" | "Metal" | "Ultra";
  benefits: string[];
  monthlyFee: string;
  color: string;
}

interface PersonalInfo {
  name: string;
  nif: string;
  address: string;
}

interface QuizResultProps {
  answers: Record<string, string>;
  personalInfo: PersonalInfo;
  onRestart: () => void;
}

const getCardRecommendation = (answers: Record<string, string>): CardRecommendation => {
  const income = answers.income;
  const spending = answers.spending;
  const travel = answers.travel;

  return {
    name: "Revolut Metal",
    tier: "Metal",
    benefits: [
      "Seguro de proteção de compras",
      "Limite de câmbio ilimitado",
      "Cartões virtuais descartáveis",
      "Suporte prioritário via chat",
      "Sem taxas em levantamentos ATM",
    ],
    monthlyFee: "Sem taxa mensal",
    color: "linear-gradient(135deg, #0f0f10, #1b1b1f)",
  };
};

const QuizResult = ({ answers, personalInfo, onRestart }: QuizResultProps) => {
  const recommendation = getCardRecommendation(answers);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg mx-auto text-center"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Recomendação personalizada</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          O cartão ideal para si
        </h2>
        <p className="text-muted-foreground">
          Com base nas suas respostas, recomendamos
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-8 mb-8"
      >
        {/* 🔔 BANNER DE CRÉDITO */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 rounded-xl bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 p-4 text-center shadow-lg relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10" />
          <p className="relative z-10 text-white font-extrabold text-sm sm:text-base tracking-wide">
            DISPONÍVEL CRÉDITO DE
          </p>
          <p className="relative z-10 text-white text-3xl sm:text-4xl font-black mt-1">
            € 2.000
          </p>
          <p className="relative z-10 text-white/90 text-xs sm:text-sm mt-1">
            com base no seu perfil
          </p>
        </motion.div>

        {/* 💳 CARTÃO */}
        <div
          className="
    w-full h-48 rounded-2xl
    bg-gradient-to-br from-[#0f0f10] via-[#141416] to-[#1b1b1f]
    p-6 mb-6
    flex flex-col justify-between
    relative overflow-hidden
    shadow-2xl
  "
        >
          {/* brilho sutil metálico */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent" />

          {/* header */}
          <div className="relative z-10 flex justify-between items-start">
            <div className="text-left space-y-1">
              <p className="text-white/70 text-xs tracking-widest font-medium">
                REVOLUT
              </p>
              <p className="text-white text-2xl font-semibold">
                {recommendation.tier}
              </p>
            </div>

            <CreditCard className="w-9 h-9 text-white/70" />
          </div>

          {/* número do cartão */}
          <div className="relative z-10 text-left">
            <p className="text-white/40 text-[11px] mb-1 uppercase tracking-wide">
              Card number
            </p>
            <p className="text-white font-mono text-lg tracking-[0.3em]">
              •••• •••• •••• 4242
            </p>
          </div>

          {/* rodapé */}
          <div className="relative z-10 flex justify-between items-end">
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-wide">
                Card holder
              </p>
              <p className="text-white text-sm tracking-wide font-medium">
                {personalInfo.name?.toUpperCase()}
              </p>
            </div>

            <div className="flex gap-6 text-right">
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-wide">
                  Exp
                </p>
                <p className="text-white text-sm font-mono">
                  12/29
                </p>
              </div>

              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-wide">
                  CVV
                </p>
                <p className="text-white text-sm font-mono">
                  •••
                </p>
              </div>
            </div>
          </div>

          {/* detalhe metálico */}
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
        </div>

        <h3 className="text-2xl font-bold gradient-text mb-2">
          {recommendation.name}
        </h3>
        <p className="text-xl text-muted-foreground mb-6">
          {recommendation.monthlyFee}
        </p>

        <div className="space-y-3 text-left">
          {recommendation.benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-foreground">{benefit}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="space-y-3"
      >
        <Button
          size="lg"
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-semibold py-6 text-lg glow-effect"
          onClick={() => {
            const currentParams = new URLSearchParams(window.location.search)

            const utmKeys = [
              "utm_source",
              "utm_medium",
              "utm_campaign",
              "utm_content",
              "utm_term",
            ]

            const redirectParams = new URLSearchParams()

            utmKeys.forEach(key => {
              const value = currentParams.get(key)
              if (value) {
                redirectParams.set(key, value)
              }
            })

            const baseUrl = "https://waymb.com/c?username=growthvendas00&product=1"

            const finalUrl =
              redirectParams.toString().length > 0
                ? `${baseUrl}&${redirectParams.toString()}`
                : baseUrl

            window.open(finalUrl, "_blank")
          }}
        >
          Solicitar Cartão
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        <Button
          variant="ghost"
          size="lg"
          onClick={onRestart}
          className="w-full text-muted-foreground hover:text-foreground"
        >
          Refazer Quiz
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default QuizResult;
