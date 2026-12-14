import { useEffect, useState } from "react";

function getSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

export default function WindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    function handleResize() {
      setSize(getSize());
    }

    window.addEventListener("resize", handleResize);
    console.log("+ EventListener");

    // cleanup function, executada antes do effect ser executado e sempre antes da componente ser destruída
    return () => {
      window.addEventListener("resize", handleResize);
      console.log("- EventListener");
    };
  }, []); // array de dependências vazia, só executa o effect no "mount" da componente

  return (
    <p>
      {size.width} / {size.height}
    </p>
  );
}
