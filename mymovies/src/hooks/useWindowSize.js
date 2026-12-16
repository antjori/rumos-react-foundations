import { useEffect, useState } from "react";

function getSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

export default function useWindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    function handleResize() {
      setSize(getSize());
    }

    window.addEventListener("resize", handleResize);

    // cleanup function , executada antes do effect ser executado, e sempre antes da componete ser destruinda
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // array de dependencias vazia so executa o effect no "mount" da componente

  return size;
}
