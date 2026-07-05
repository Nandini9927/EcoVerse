import { createContext, useState, useEffect } from "react";

export const EcoContext = createContext();

function EcoProvider({ children }) {
  const [ecoScore, setEcoScore] = useState(92);
  const [treesSaved, setTreesSaved] = useState(48);
  const [progress, setProgress] = useState(82);
  const [completed, setCompleted] = useState(false);

  const [ecoCoins, setEcoCoins] = useState(250);
  const [level, setLevel] = useState(5);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("ecoData"));

    if (data) {
      setEcoScore(data.ecoScore ?? 92);
      setTreesSaved(data.treesSaved ?? 48);
      setProgress(data.progress ?? 82);
      setCompleted(data.completed ?? false);
      setEcoCoins(data.ecoCoins ?? 250);
      setLevel(data.level ?? 5);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "ecoData",
      JSON.stringify({
        ecoScore,
        treesSaved,
        progress,
        completed,
        ecoCoins,
        level,
      })
    );
  }, [
    ecoScore,
    treesSaved,
    progress,
    completed,
    ecoCoins,
    level,
  ]);

  const completeChallenge = () => {
    if (completed) return;

    setEcoScore((prev) => prev + 10);
    setTreesSaved((prev) => prev + 1);
    setProgress((prev) => Math.min(prev + 8, 100));
    setEcoCoins((prev) => prev + 50);

    if (ecoScore + 10 >= 100) {
      setLevel((prev) => prev + 1);
    }

    setCompleted(true);
  };

  return (
    <EcoContext.Provider
      value={{
        ecoScore,
        treesSaved,
        progress,
        completed,
        ecoCoins,
        level,
        completeChallenge,
      }}
    >
      {children}
    </EcoContext.Provider>
  );
}

export default EcoProvider;