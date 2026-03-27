import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <span className="logo-icon">🎰</span>
          <h1 className="header-title">Lucky Star Casino</h1>
        </div>
        <p className="header-subtitle">¡Bienvenido! Probá tu suerte y ganá en grande</p>
        <div className="header-divider" />
        <p className="header-tagline">✦ Tragamonedas Premium ✦</p>
      </div>
    </header>
  );
}

export default Header;
