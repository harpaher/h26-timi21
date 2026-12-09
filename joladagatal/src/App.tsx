import confetti from "canvas-confetti";
import { Toaster, toast } from "sonner";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Door } from "./components/Door";
import { surprises } from "./data/surprises";

const TEST_MODE = false;

function isUnlocked(day: number): boolean {
  if (TEST_MODE) return true;

  const today = new Date();

  return today.getMonth() === 11 && day <= today.getDate();
}
function App() {
  const [opened, setOpened] = useLocalStorage<number[]>("opened-doors", []);
  function openDoor(day: number) {
    if (!isUnlocked(day)) {
      toast.error("Þolinmæði! Þessi dagur er ekki kominn.");
      return;
    }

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

      <p className="count">
        {opened.length} af {surprises.length} hólfum opnuð
      </p>

      <div className="grid">
        {surprises.map((surprise, index) => {
          const day = index + 1;

          return (
            <Door key={day} day={day} surprise={surprise} isOpen={opened.includes(day)} isLocked={!isUnlocked(day)} onOpen={openDoor} />
          );
        })}
      </div>
      <button type="button" className="reset-button" onClick={() => setOpened([])}>
        Endurstilla jóladagatal
      </button>

      <Toaster />
    </div>
  );
}

export default App;
