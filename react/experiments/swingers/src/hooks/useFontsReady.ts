import { useEffect, useState } from "react";

export const useFontsReady = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      setReady(true);
    });
  }, []);

  return ready;
};