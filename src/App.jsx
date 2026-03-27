import Swal from "sweetalert2";
import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import CoinCard from "./components/CoinCard";
import Button from "./components/Button";
import gatito from "./assets/gatitoWin.jpg";

function App() {
  const arrayFrutas = ["🍌", "🍇", "🍉", "🍒"];
  const [valores, setValores] = useState([1, 2, 3, 4]);
  const [countWin, setCountWin] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const girar = () => {
    if (isSpinning) return;

    const randomValores = valores.map(
      () => Math.floor(Math.random() * valores.length) + 1,
    );
    setValores(randomValores);
    setIsSpinning(true);

    // 1500ms animación + 300ms de stagger máximo = 1800ms, damos 100ms de margen
    setTimeout(() => {
      setIsSpinning(false);
      if (
        randomValores[0] === randomValores[1] &&
        randomValores[1] === randomValores[2] &&
        randomValores[2] === randomValores[3]
      ) {
        setCountWin((c) => c + 1);
        Swal.fire({
          theme: "dark",
          title: "¡Ganaste! 🎉",
          imageUrl: gatito,
          imageWidth: 400,
          imageAlt: "gatito ganador",
          confirmButtonText: "Cobrar!",
        });
      }
    }, 700);
  };

  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <div className="machine-wrapper">
          <p className="machine-label">✦ Tus Ruletas ✦</p>
          <div className="reels-row">
            <CoinCard
              valor={valores[0]}
              frutas={arrayFrutas}
              spinning={isSpinning}
              delay={0}
            />
            <div className="reel-divider" />
            <CoinCard
              valor={valores[1]}
              frutas={arrayFrutas}
              spinning={isSpinning}
              delay={50}
            />
            <div className="reel-divider" />
            <CoinCard
              valor={valores[2]}
              frutas={arrayFrutas}
              spinning={isSpinning}
              delay={100}
            />
            <div className="reel-divider" />
            <CoinCard
              valor={valores[3]}
              frutas={arrayFrutas}
              spinning={isSpinning}
              delay={150}
            />
          </div>
          <Button onGirar={girar} />
        </div>
        <div style={{ fontSize: "2rem", paddingTop: "2rem" }}>
          Victorias: {countWin}
        </div>
      </div>
      <footer className="app-footer">
        <span>
          Creado por <strong>Nicolas Agnello</strong>
        </span>
        <span className="footer-divider">|</span>
        <span>Trabajo Practico &mdash; Programacion III</span>
      </footer>
    </div>
  );
}

export default App;
