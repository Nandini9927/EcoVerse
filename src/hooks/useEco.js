import { useEffect, useState } from "react";

function useEco() {
  const [ecoScore, setEcoScore] = useState(() => {
    return Number(localStorage.getItem("ecoScore")) || 92;
  });

  const [trees, setTrees] = useState(() => {
    return Number(localStorage.getItem("trees")) || 48;
  });

  const completeChallenge = () => {
    setEcoScore((prev) => {
      const updated = prev + 10;
      localStorage.setItem("ecoScore", updated);
      return updated;
    });

    setTrees((prev) => {
      const updated = prev + 1;
      localStorage.setItem("trees", updated);
      return updated;
    });
  };

  useEffect(() => {
    localStorage.setItem("ecoScore", ecoScore);
    localStorage.setItem("trees", trees);
  }, [ecoScore, trees]);

  return {
    ecoScore,
    trees,
    completeChallenge,
  };
}

export default useEco;