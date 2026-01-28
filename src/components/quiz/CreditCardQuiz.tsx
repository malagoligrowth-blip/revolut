import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuizProgress from "./QuizProgress";
import QuizQuestion, { QuizQuestionData } from "./QuizQuestion";
import QuizResult from "./QuizResult";
import PersonalInfoForm, { PersonalInfo } from "./PersonalInfoForm";
import LoadingAnimation from "./LoadingAnimation";

const questions: QuizQuestionData[] = [
  {
    id: "occupation",
    question: "Qual é a sua ocupação atual?",
    subtitle: "Isso nos ajuda a entender o seu perfil",
    options: [
      { value: "employed", label: "Empregado", description: "Trabalho por conta de outrem", icon: "briefcase" },
      { value: "self-employed", label: "Trabalhador Independente", description: "Freelancer ou empresário", icon: "user" },
      { value: "student", label: "Estudante", description: "A tempo inteiro ou parcial", icon: "graduation" },
      { value: "retired", label: "Reformado", description: "Já não trabalho", icon: "building" },
    ],
  },
  {
    id: "income",
    question: "Qual é o seu rendimento mensal?",
    subtitle: "Selecione a faixa que melhor corresponde",
    options: [
      { value: "low", label: "Até €1.500", description: "Rendimento básico", icon: "wallet" },
      { value: "medium", label: "€1.500 - €3.000", description: "Rendimento médio", icon: "wallet" },
      { value: "medium-high", label: "€3.000 - €5.000", description: "Rendimento médio-alto", icon: "trending" },
      { value: "high", label: "Mais de €5.000", description: "Rendimento elevado", icon: "trending" },
    ],
  },
  {
    id: "spending",
    question: "Como descreveria os seus hábitos de consumo?",
    subtitle: "Pense nas suas despesas mensais típicas",
    options: [
      { value: "conservative", label: "Conservador", description: "Gasto apenas o essencial", icon: "wallet" },
      { value: "moderate", label: "Moderado", description: "Equilibrio entre poupar e gastar", icon: "shopping" },
      { value: "active", label: "Ativo", description: "Gosto de experiências e compras", icon: "creditCard" },
      { value: "luxury", label: "Premium", description: "Valorizo qualidade e exclusividade", icon: "trending" },
    ],
  },
  {
    id: "travel",
    question: "Com que frequência viaja para o estrangeiro?",
    subtitle: "Viagens de lazer ou trabalho",
    options: [
      { value: "rarely", label: "Raramente", description: "Menos de 1 vez por ano", icon: "building" },
      { value: "occasional", label: "Ocasionalmente", description: "1-3 vezes por ano", icon: "globe" },
      { value: "frequent", label: "Frequentemente", description: "4-8 vezes por ano", icon: "plane" },
      { value: "very-frequent", label: "Muito frequentemente", description: "Mais de 8 vezes por ano", icon: "plane" },
    ],
  },
  {
    id: "priority",
    question: "O que mais valoriza num cartão?",
    subtitle: "Escolha a sua prioridade principal",
    options: [
      { value: "cashback", label: "Cashback", description: "Receber de volta em compras", icon: "trending" },
      { value: "travel", label: "Benefícios de viagem", description: "Lounges, seguros, câmbio", icon: "plane" },
      { value: "low-fees", label: "Taxas baixas", description: "Minimizar custos", icon: "wallet" },
      { value: "premium", label: "Experiência premium", description: "Exclusividade e status", icon: "creditCard" },
    ],
  },
];

const CreditCardQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "",
    nif: "",
    address: "",
  });
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Total steps: questions + personal info form
  const totalSteps = questions.length + 1;
  const isPersonalInfoStep = currentStep === questions.length;
  const currentQuestion = questions[currentStep];

  const handleSelect = (value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    } else if (isPersonalInfoStep) {
      // Start loading animation then show result
      setIsLoading(true);
    }
  };

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        setIsComplete(true);
      }, 3000); // 3 second loading animation
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setPersonalInfo({ name: "", nif: "", address: "" });
    setIsComplete(false);
    setIsLoading(false);
    setDirection(0);
  };

  const canProceed = isPersonalInfoStep
    ? personalInfo.name.trim() && personalInfo.nif.trim() && personalInfo.address.trim()
    : answers[currentQuestion?.id];

  if (isLoading) {
    return <LoadingAnimation />;
  }

  if (isComplete) {
    return <QuizResult answers={answers} personalInfo={personalInfo} onRestart={handleRestart} />;
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <QuizProgress currentStep={currentStep + 1} totalSteps={totalSteps} />

      <AnimatePresence mode="wait">
        {isPersonalInfoStep ? (
          <PersonalInfoForm
            key="personal-info"
            data={personalInfo}
            onChange={setPersonalInfo}
            direction={direction}
          />
        ) : (
          <QuizQuestion
            key={currentQuestion.id}
            question={currentQuestion}
            selectedValue={answers[currentQuestion.id] || null}
            onSelect={handleSelect}
            direction={direction}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex justify-between mt-8"
      >
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={currentStep === 0}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <Button
          onClick={handleNext}
          disabled={!canProceed}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-medium px-6 disabled:opacity-50"
        >
          {isPersonalInfoStep ? "Ver Resultado" : "Próximo"}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </motion.div>
    </div>
  );
};

export default CreditCardQuiz;
