import { Gift, Lock } from "lucide-react";
import { motion } from "motion/react";

type DoorProps = {
  day: number;
  surprise: string;
  isOpen: boolean;
  isLocked: boolean;
  onOpen: (day: number) => void;
};

export function Door({ day, surprise, isOpen, isLocked, onOpen }: DoorProps) {
  return (
    <div className="cell">
      <div className="inside">
        <span className="day-small">{day}</span>
        <p>{surprise}</p>
      </div>

      <motion.button
        className="door"
        aria-label={`${day}. desember`}
        style={{ transformOrigin: "left" }}
        animate={{ rotateY: isOpen ? -110 : 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onOpen(day)}
      >
        <span className="day">{day}</span>
        {isLocked ? <Lock /> : <Gift />}
      </motion.button>
    </div>
  );
}
