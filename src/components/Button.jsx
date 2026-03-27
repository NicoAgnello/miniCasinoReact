import "./Button.css";

const Button = ({onGirar}) => {
  return (
    <div className="spin-wrapper">
      <button onClick={onGirar} className="spin-btn">¡Girar!</button>
    </div>
  );
};

export default Button;
