// Pixel art SVG components for the 8-bit financial game

export const PixelCoin = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="12" height="12" fill="#FFD700"/>
    <rect x="3" y="3" width="10" height="10" fill="#FFA500"/>
    <rect x="4" y="4" width="8" height="8" fill="#FFD700"/>
    <rect x="6" y="5" width="4" height="6" fill="#FFA500"/>
    <rect x="5" y="6" width="2" height="4" fill="#FFD700"/>
    <rect x="9" y="6" width="2" height="4" fill="#FFD700"/>
  </svg>
)

export const PixelCharacter = ({ className = "w-24 h-24", emotion = "neutral" }) => {
  const mouthY = emotion === "happy" ? 12 : emotion === "sad" ? 14 : 13
  const mouthHeight = emotion === "happy" ? 2 : 1
  
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <rect x="4" y="8" width="8" height="6" fill="#48b848"/>
      <rect x="5" y="9" width="6" height="4" fill="#68c868"/>
      {/* Head */}
      <rect x="3" y="2" width="10" height="8" fill="#ffd888"/>
      <rect x="4" y="3" width="8" height="6" fill="#ffe8a8"/>
      {/* Eyes */}
      <rect x="5" y="5" width="2" height="2" fill="#1a1a2e"/>
      <rect x="9" y="5" width="2" height="2" fill="#1a1a2e"/>
      {/* Mouth */}
      <rect x="6" y={mouthY} width="4" height={mouthHeight} fill="#1a1a2e"/>
      {/* Hair */}
      <rect x="3" y="1" width="10" height="2" fill="#885522"/>
      <rect x="4" y="0" width="8" height="2" fill="#885522"/>
    </svg>
  )
}

export const PixelHouse = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="12" height="7" fill="#885522"/>
    <rect x="3" y="9" width="10" height="5" fill="#a87848"/>
    <rect x="5" y="11" width="4" height="4" fill="#684828"/>
    <rect x="4" y="6" width="8" height="3" fill="#c88848"/>
    <rect x="6" y="4" width="4" height="3" fill="#d89858"/>
    <rect x="7" y="2" width="2" height="3" fill="#e8a868"/>
    <rect x="5" y="10" width="2" height="2" fill="#88c8ff"/>
    <rect x="9" y="10" width="2" height="2" fill="#88c8ff"/>
  </svg>
)

export const PixelChart = ({ className = "w-16 h-16", trending = "up" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="2" height="14" fill="#48b848"/>
    <rect x="1" y="14" width="14" height="2" fill="#48b848"/>
    {trending === "up" ? (
      <>
        <rect x="3" y="10" width="2" height="4" fill="#68c868"/>
        <rect x="6" y="7" width="2" height="7" fill="#88d888"/>
        <rect x="9" y="4" width="2" height="10" fill="#a8e8a8"/>
        <rect x="12" y="2" width="2" height="12" fill="#c8f8c8"/>
        <rect x="13" y="1" width="2" height="2" fill="#48b848"/>
      </>
    ) : (
      <>
        <rect x="3" y="2" width="2" height="12" fill="#b84848"/>
        <rect x="6" y="5" width="2" height="9" fill="#c85858"/>
        <rect x="9" y="8" width="2" height="6" fill="#d86868"/>
        <rect x="12" y="10" width="2" height="4" fill="#e87878"/>
      </>
    )}
  </svg>
)

export const PixelBriefcase = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="5" width="12" height="9" fill="#485868"/>
    <rect x="3" y="6" width="10" height="7" fill="#687888"/>
    <rect x="6" y="2" width="4" height="4" fill="#485868"/>
    <rect x="7" y="3" width="2" height="2" fill="#8898a8"/>
    <rect x="5" y="9" width="6" height="2" fill="#8898a8"/>
    <rect x="7" y="10" width="2" height="1" fill="#485868"/>
  </svg>
)

export const PixelShield = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="2" width="10" height="10" fill="#4868a8"/>
    <rect x="4" y="3" width="8" height="8" fill="#6888c8"/>
    <rect x="8" y="5" width="2" height="6" fill="#88a8e8"/>
    <rect x="5" y="8" width="6" height="2" fill="#88a8e8"/>
  </svg>
)

export const PixelSkull = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="3" width="8" height="8" fill="#d8d8d8"/>
    <rect x="5" y="4" width="6" height="6" fill="#e8e8e8"/>
    <rect x="5" y="6" width="2" height="2" fill="#1a1a2e"/>
    <rect x="9" y="6" width="2" height="2" fill="#1a1a2e"/>
    <rect x="7" y="9" width="2" height="1" fill="#1a1a2e"/>
    <rect x="5" y="11" width="2" height="2" fill="#c8c8c8"/>
    <rect x="7" y="11" width="2" height="2" fill="#c8c8c8"/>
    <rect x="9" y="11" width="2" height="2" fill="#c8c8c8"/>
  </svg>
)

export const PixelTrophy = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="12" width="4" height="2" fill="#FFD700"/>
    <rect x="5" y="10" width="6" height="3" fill="#FFA500"/>
    <rect x="4" y="4" width="8" height="7" fill="#FFD700"/>
    <rect x="5" y="5" width="6" height="5" fill="#FFC700"/>
    <rect x="2" y="5" width="2" height="4" fill="#FFA500"/>
    <rect x="12" y="5" width="2" height="4" fill="#FFA500"/>
    <rect x="6" y="1" width="4" height="3" fill="#FFD700"/>
    <rect x="7" y="0" width="2" height="2" fill="#FFC700"/>
  </svg>
)

export const PixelBook = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="12" height="11" fill="#4868a8"/>
    <rect x="3" y="4" width="10" height="9" fill="#6888c8"/>
    <rect x="2" y="3" width="2" height="11" fill="#385898"/>
    <rect x="5" y="6" width="6" height="1" fill="#88a8e8"/>
    <rect x="5" y="8" width="6" height="1" fill="#88a8e8"/>
    <rect x="5" y="10" width="4" height="1" fill="#88a8e8"/>
  </svg>
)

export const PixelCar = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="12" height="5" fill="#4868a8"/>
    <rect x="3" y="6" width="10" height="3" fill="#6888c8"/>
    <rect x="4" y="7" width="3" height="2" fill="#88c8ff"/>
    <rect x="9" y="7" width="3" height="2" fill="#88c8ff"/>
    <rect x="3" y="12" width="3" height="3" fill="#1a1a2e"/>
    <rect x="10" y="12" width="3" height="3" fill="#1a1a2e"/>
    <rect x="4" y="13" width="1" height="1" fill="#484848"/>
    <rect x="11" y="13" width="1" height="1" fill="#484848"/>
  </svg>
)

export const PixelBag = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="6" width="10" height="8" fill="#885522"/>
    <rect x="4" y="7" width="8" height="6" fill="#a87848"/>
    <rect x="6" y="3" width="4" height="4" fill="#885522"/>
    <rect x="5" y="10" width="6" height="1" fill="#684828"/>
    <rect x="7" y="9" width="2" height="2" fill="#c89858"/>
  </svg>
)

export const PixelWarning = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="1" width="2" height="2" fill="#FFA500"/>
    <rect x="6" y="3" width="6" height="2" fill="#FFA500"/>
    <rect x="4" y="5" width="10" height="2" fill="#FFA500"/>
    <rect x="2" y="7" width="14" height="2" fill="#FFA500"/>
    <rect x="2" y="9" width="14" height="4" fill="#FFA500"/>
    <rect x="4" y="13" width="10" height="2" fill="#FFA500"/>
    <rect x="7" y="8" width="2" height="4" fill="#1a1a2e"/>
    <rect x="7" y="5" width="2" height="2" fill="#1a1a2e"/>
  </svg>
)

export const getImageComponent = (imageType) => {
  const components = {
    salary: PixelBriefcase,
    investment: PixelChart,
    credit: PixelBag,
    emergency: PixelWarning,
    education: PixelBook,
    house: PixelHouse,
    retirement: PixelCoin,
    insurance: PixelShield,
    bonus: PixelCoin,
    business: PixelBriefcase,
    taxes: PixelBag,
    goal: PixelTrophy,
  }
  return components[imageType] || PixelCoin
}
