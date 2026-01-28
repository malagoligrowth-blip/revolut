import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, FileText, MapPin } from "lucide-react";

export interface PersonalInfo {
  name: string;
  nif: string;
  address: string;
}

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
  direction: number;
}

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

const PersonalInfoForm = ({ data, onChange, direction }: PersonalInfoFormProps) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key="personal-info"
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
            Os seus dados pessoais
          </h2>
          <p className="text-muted-foreground">
            Preencha as informações abaixo para continuar
          </p>
        </div>

        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-2"
          >
            <Label htmlFor="name" className="text-foreground flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              Nome Completo
            </Label>
            <Input
              id="name"
              placeholder="Introduza o seu nome completo"
              value={data.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="bg-muted/50 border-border/50 focus:border-primary transition-colors"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-2"
          >
            <Label htmlFor="nif" className="text-foreground flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              NIF (Número de Identificação Fiscal)
            </Label>
            <Input
              id="nif"
              placeholder="Introduza o seu NIF"
              value={data.nif}
              onChange={(e) => handleChange("nif", e.target.value)}
              maxLength={9}
              className="bg-muted/50 border-border/50 focus:border-primary transition-colors"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <Label htmlFor="address" className="text-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Endereço
            </Label>
            <Input
              id="address"
              placeholder="Introduza o seu endereço completo"
              value={data.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="bg-muted/50 border-border/50 focus:border-primary transition-colors"
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PersonalInfoForm;
