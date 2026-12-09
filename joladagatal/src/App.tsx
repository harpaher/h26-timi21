import confetti from "canvas-confetti";
import { Toaster, toast } from "sonner";
import { useState } from "react";
import { Door } from "./components/Door";
import { surprises } from "./data/surprises";

function App() {
  const [opened, setOpened] = useState<number[]>([]);
  function openDoor(day: number) {
    if (opened.includes(day)) return;

    setOpened([...opened, day]);
    toast(`${day}. desember: ${surprises[day - 1]}`);

    if (day === 24) {
      confetti({ particleCount: 200, spread: 90 });
    }
  }
  return (
    <div className="app">
      <h1 className="title">Jóladagatal</h1>

      <div className="grid">
        {surprises.map((surprise, index) => {
          const day = index + 1;

          return <Door key={day} day={day} surprise={surprise} isOpen={opened.includes(day)} onOpen={openDoor} />;
        })}
      </div>

      <Toaster />
    </div>
  );
}

export default App;
