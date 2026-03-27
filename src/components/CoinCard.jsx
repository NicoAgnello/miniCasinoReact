import "./CoinCard.css";

const CoinCard = ({ valor, frutas, spinning, delay = 0 }) => {
  return (
    <div className="reel">
      <div className="reel-shine" />
      <p
        className={spinning ? "spinning" : ""}
        style={spinning ? { animationDelay: `${delay}ms` } : {}}
      >
        {frutas[valor - 1]}
      </p>
    </div>
  );
};

export default CoinCard;
