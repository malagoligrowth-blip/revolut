import { motion, AnimatePresence } from "framer-motion";
import QuizOption from "./QuizOption";
import { 
  Wallet, 
  CreditCard, 
  Globe, 
  ShoppingBag, 
  TrendingUp, 
  Plane,
  Building2,
  User,
  Briefcase,
  GraduationCap
} from "lucide-react";

export interface QuizQuestionData {
  id: string;
  question: string;
  subtitle?: string;
  options: {
    value: string;
    label: string;
    description?: string;
    icon?: string;
  }[];
}

interface QuizQuestionProps {
  question: QuizQuestionData;
  selectedValue: string | null;
  onSelect: (value: string) => void;
  direction: number;
}

const iconMap: Record<string, React.ReactNode> = {
  wallet: <Wallet className="w-5 h-5 text-primary" />,
  creditCard: <CreditCard className="w-5 h-5 text-primary" />,
  globe: <Globe className="w-5 h-5 text-primary" />,
  shopping: <ShoppingBag className="w-5 h-5 text-primary" />,
  trending: <TrendingUp className="w-5 h-5 text-primary" />,
  plane: <Plane className="w-5 h-5 text-primary" />,
  building: <Building2 className="w-5 h-5 text-primary" />,
  user: <User className="w-5 h-5 text-primary" />,
  briefcase: <Briefcase className="w-5 h-5 text-primary" />,
  graduation: <GraduationCap className="w-5 h-5 text-primary" />,
};

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

const QuizQuestion = ({ question, selectedValue, onSelect, direction }: QuizQuestionProps) => {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={question.id}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="w-full"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {question.question}
          </h2>
          {question.subtitle && (
            <p className="text-muted-foreground">{question.subtitle}</p>
          )}
        </div>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <motion.div
              key={option.value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <QuizOption
                label={option.label}
                description={option.description}
                isSelected={selectedValue === option.value}
                onClick={() => onSelect(option.value)}
                icon={option.icon ? iconMap[option.icon] : undefined}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuizQuestion;
