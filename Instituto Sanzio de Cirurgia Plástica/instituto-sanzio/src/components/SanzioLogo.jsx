const SanzioLogo = ({ size = 44, variant = "gold" }) => {
  const gold    = variant === "white" ? "#FFFFFF" : "#B8960C";
  const goldMid = variant === "white" ? "rgba(255,255,255,0.6)" : "#D4AF37";

  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 44 48"
         fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M8 38 C8 30 12 24 18 20 C20 18.5 21 16 22 13 C23 10 24 8 24 6 C24 4 23 2.5 22 2 C21 1.5 20 2 19.5 3 C19 4 19.5 5.5 20 6.5 C21 8.5 22 10 22 13"
        stroke={gold} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <path
        d="M18 20 C15 22 12 26 11 30 C10 34 11 38 12 40 C13 42 14 43 16 43.5 C18 44 20 43.5 22 43 C24 42.5 26 44 28 43.5 C30 43 31 42 32 40 C33 38 34 34 33 30 C32 26 29 22 26 20 C24 18.5 23 16 22 13"
        stroke={gold} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <circle cx="22" cy="5" r="1.8" fill={goldMid} opacity="0.8"/>
      <line x1="6" y1="47" x2="38" y2="47"
            stroke={gold} strokeWidth="0.6" opacity="0.5"/>
    </svg>
  );
};

export default SanzioLogo;
