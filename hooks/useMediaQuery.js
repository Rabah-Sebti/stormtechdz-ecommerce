import { useEffect, useState } from "react";

export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  const updateMatches = () => {
    const mediaQueryList = window.matchMedia(query);
    setMatches(mediaQueryList.matches);
  };

  useEffect(() => {
    updateMatches();
    const mediaQueryList = window.matchMedia(query);
    mediaQueryList.addEventListener("change", updateMatches);

    return () => {
      mediaQueryList.removeEventListener("change", updateMatches);
    };
  }, [query]);

  return matches;
};
