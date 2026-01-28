import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface QuizOptionProps {
  label: string;
  description?: string;
  isSelected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

const QuizOption = ({ label, description, isSelected, onClick, icon }: QuizOptionProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`w-full p-4 rounded-xl text-left transition-all duration-300 border ${
        isSelected
          ? "border-primary bg-primary/10 glow-effect"
          : "border-border bg-secondary/50 hover:border-primary/50 hover:bg-secondary"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon && (
            <div className={`p-2 rounded-lg ${isSelected ? "bg-primary/20" : "bg-muted"}`}>
              {icon}
            </div>
          )}
          <div>
            <p className={`font-medium ${isSelected ? "text-primary" : "text-foreground"}`}>
              {label}
            </p>
            {description && (
              <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
            )}
          </div>
        </div>
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            isSelected
              ? "border-primary bg-primary"
              : "border-muted-foreground"
          }`}
        >
          {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
        </div>
      </div>
    </motion.button>
  );
};

export default QuizOption;
