import { Gift } from "lucide-react";
import { motion } from "motion/react";

type DoorProps = {
  day: number;
  surprise: string;
  isOpen: boolean;
  onOpen: (day: number) => void;
};

export function Door({ day, surprise, isOpen, onOpen }: DoorProps) {
  return (
    <div className="cell">
      <div className="inside">
        <span className="day-small">{day}</span>
        <p>{surprise}</p>
      </div>

      <motion.button
        className="door"
        style={{ transformOrigin: "left" }}
        animate={{ rotateY: isOpen ? -110 : 0 }}
        transition={{ duration: 0.6 }}
        onClick={() => onOpen(day)}
      >
        <span className="day">{day}</span>
        <Gift />
      </motion.button>
    </div>
  );
}
