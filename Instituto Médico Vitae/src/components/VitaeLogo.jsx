const VitaeLogo = ({ size = 40, variant = "color" }) => {
  const teal  = variant === "white" ? "#FFFFFF" : "#0D7377";
  const navy  = variant === "white" ? "#FFFFFF" : "#14213D";
  const light = variant === "white" ? "rgba(255,255,255,0.5)" : "#32E0C4";

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none"
         xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Folha principal esquerda */}
      <path d="M24 42 C14 34 8 24 10 14 C14 6 22 4 24 8 C24 8 24 8 24 8Z"
            fill={teal} opacity="0.9"/>
      {/* Folha principal direita */}
      <path d="M24 42 C34 34 40 24 38 14 C34 6 26 4 24 8 C24 8 24 8 24 8Z"
            fill={navy} opacity="0.85"/>
      {/* Cruz médica sutil no centro */}
      <rect x="21.5" y="16" width="5" height="14" rx="2" fill="white" opacity="0.9"/>
      <rect x="17" y="20.5" width="14" height="5" rx="2" fill="white" opacity="0.9"/>
      {/* Brilho no topo */}
      <circle cx="24" cy="9" r="2.5" fill={light} opacity="0.7"/>
    </svg>
  );
};

export default VitaeLogo;
