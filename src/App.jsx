import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import CoinCard from "./components/CoinCard";
import Button from "./components/Button";
function App() {
  const [valor1, setRuleta1] = useState(1);
  const [valor2, setRuleta2] = useState(2);
  const [valor3, setRuleta3] = useState(3);

  return (
    <>
      <Header />
      <CoinCard valor={valor1} />
      <CoinCard valor={valor2} />
      <CoinCard valor={valor3} />
      <Button />
    </>
  );
}

export default App;
