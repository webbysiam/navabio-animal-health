import type { SpeciesCategory } from '../types'

export function NavaBioMark({ light = false }: { light?: boolean }) {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <circle cx="21" cy="21" r="20" fill={light ? '#0A8A3F' : '#0A8A3F'} />
      <circle cx="21" cy="21" r="18" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
      <path
        d="M12 24.5C15.5 21 19 21 22.5 24.5C25.5 27.5 28.5 27.5 31 24.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M12 18.5C15.5 15 19 15 22.5 18.5C25.5 21.5 28.5 21.5 31 18.5"
        stroke="#86EFAC"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="21" cy="12" r="2.2" fill="#FFFFFF" />
    </svg>
  )
}

export function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M12.5 8H3.5M7 4.5L3.5 8L7 11.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GlobeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 8H13.5M8 2C9.7 4 9.7 12 8 14M8 2C6.3 4 6.3 12 8 14" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.7 10.7L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 18C10 18 16 12.8 16 8.2C16 4.8 13.3 2 10 2C6.7 2 4 4.8 4 8.2C4 12.8 10 18 10 18Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="10" cy="8.2" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

export function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 3.5H7.8L9.2 7L7.2 8.4C8.1 10.2 9.8 11.9 11.6 12.8L13 10.8L16.5 12.2V15.5C16.5 16.3 15.8 17 15 17C8.9 17 3 11.1 3 5C3 4.2 3.7 3.5 4.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 5.5L10 10.5L16.5 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 3H12C9.8 3 8 4.8 8 7V10H5V14H8V21H12V14H15.2L16 10H12V7.2C12 6.5 12.5 6 13.2 6H15V3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 10.5V16.5M8 7.5V7.6M12 16.5V10.5M12 12.5C12 11.2 13.1 10.5 14.3 10.5C15.6 10.5 16.5 11.3 16.5 12.8V16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" />
    </svg>
  )
}

export function FeatureIcon({ index }: { index: string }) {
  if (index === '01' || index === '04') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L19 6V11.5C19 16.2 16 20 12 21.5C8 20 5 16.2 5 11.5V6L12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M9 12L11.2 14.2L15.5 9.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === '02' || index === '05') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 12H7L9.5 6L13.5 18L16.5 12H21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SectorSceneSvg({ species }: { species: SpeciesCategory }) {
  if (species === 'poultry') {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="poultryBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d2f1f" />
            <stop offset="55%" stopColor="#3b5e2b" />
            <stop offset="100%" stopColor="#9a6423" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#poultryBg)" />
        <circle cx="620" cy="120" r="140" fill="rgba(246, 196, 120, 0.16)" />
        <path d="M0 360 Q220 310 460 355 T800 330 V500 H0 Z" fill="rgba(10, 35, 18, 0.55)" />
        <g transform="translate(450, 145) scale(1.6)" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4">
          <path d="M72 28C72 19 80 12 88 12C97 12 104 19 104 28C104 33 101 38 97 41L116 54L99 67C102 82 98 102 85 117C71 132 48 140 24 136C6 132 -8 118 -12 99C4 101 18 95 27 83C34 74 39 60 46 49C52 39 61 31 72 28Z" />
        </g>
      </svg>
    )
  }

  if (species === 'cattle') {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cattleBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0e2a23" />
            <stop offset="55%" stopColor="#14533c" />
            <stop offset="100%" stopColor="#2b6777" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#cattleBg)" />
        <circle cx="600" cy="130" r="150" fill="rgba(134, 239, 172, 0.14)" />
        <path d="M0 350 Q260 295 520 345 T800 320 V500 H0 Z" fill="rgba(7, 26, 19, 0.55)" />
        <g transform="translate(460, 125) scale(1.7)" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="4">
          <path d="M36 32C28 18 32 8 42 8C49 8 55 15 58 25H106C109 15 115 8 122 8C132 8 136 18 128 32L141 62C143 68 139 75 132 75H124L117 128C115 142 103 152 89 152H75C61 152 49 142 47 128L40 75H32C25 75 21 68 23 62L36 32Z" />
        </g>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aquaBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#07222b" />
          <stop offset="55%" stopColor="#0b4f5c" />
          <stop offset="100%" stopColor="#0a8a6b" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#aquaBg)" />
      <circle cx="620" cy="140" r="135" fill="rgba(56, 189, 248, 0.16)" />
      <path d="M0 340 Q180 310 360 340 T720 340 T800 330 V500 H0 Z" fill="rgba(5, 25, 34, 0.55)" />
      <g transform="translate(430, 150) scale(1.65)" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4">
        <path d="M18 68C40 38 72 24 106 24C131 24 154 36 167 68C154 100 131 112 106 112C72 112 40 98 18 68Z" />
        <path d="M18 68L2 48V88L18 68Z" fill="rgba(255,255,255,0.12)" />
      </g>
    </svg>
  )
}

export function ProductPackshotSvg({
  name,
  formulationType,
  accentColor,
}: {
  name: string
  formulationType: string
  accentColor: string
}) {
  const isPremixOrPowder =
    formulationType === 'Feed Premix' || formulationType === 'Water Conditioner'

  if (isPremixOrPowder) {
    return (
      <svg width="136" height="148" viewBox="0 0 150 165" fill="none" aria-hidden="true">
        <rect x="24" y="18" width="102" height="132" rx="12" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
        <rect x="24" y="18" width="102" height="20" rx="8" fill={accentColor} />
        <rect x="33" y="48" width="84" height="58" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
        <rect x="40" y="57" width="36" height="5" rx="2.5" fill="#0A8A3F" />
        <text x="75" y="79" textAnchor="middle" fill="#111827" fontSize="8.5" fontWeight="700" fontFamily="Instrument Sans, sans-serif">
          {name}
        </text>
        <text x="75" y="94" textAnchor="middle" fill="#6B7280" fontSize="7" fontFamily="Instrument Sans, sans-serif">
          {formulationType}
        </text>
        <rect x="44" y="118" width="62" height="14" rx="7" fill="rgba(10,138,63,0.12)" />
        <text x="75" y="128" textAnchor="middle" fill="#0A8A3F" fontSize="7.2" fontWeight="700" fontFamily="Instrument Sans, sans-serif">
          NAVABIO VET
        </text>
      </svg>
    )
  }

  return (
    <svg width="136" height="148" viewBox="0 0 150 165" fill="none" aria-hidden="true">
      <rect x="54" y="14" width="42" height="16" rx="4" fill="#1F2937" />
      <rect x="44" y="30" width="62" height="13" rx="5" fill={accentColor} />
      <rect x="30" y="41" width="90" height="108" rx="14" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
      <rect x="38" y="54" width="74" height="74" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
      <rect x="38" y="54" width="74" height="11" rx="4" fill="#0A8A3F" />
      <text x="75" y="84" textAnchor="middle" fill="#111827" fontSize="8.2" fontWeight="700" fontFamily="Instrument Sans, sans-serif">
        {name}
      </text>
      <text x="75" y="99" textAnchor="middle" fill="#6B7280" fontSize="7" fontFamily="Instrument Sans, sans-serif">
        {formulationType}
      </text>
      <rect x="52" y="110" width="46" height="10" rx="5" fill="rgba(10,138,63,0.12)" />
      <text x="75" y="117.5" textAnchor="middle" fill="#0A8A3F" fontSize="6.5" fontWeight="700" fontFamily="Instrument Sans, sans-serif">
        NAVABIO
      </text>
    </svg>
  )
}
