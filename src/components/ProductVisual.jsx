function Scene({ bg, children }) {
  return (
    <>
      <rect width="320" height="240" fill={bg} />
      {children}
    </>
  )
}

function Shirt() {
  return (
    <Scene bg="#FFD0C4">
      <circle cx="262" cy="36" r="22" fill="#FFE14A" />
      <path
        d="M112 48 L160 76 L208 48 L244 76 L226 92 L218 198 L102 198 L94 92 L76 76 Z"
        fill="#FFFDF9"
        stroke="#241833"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M126 92 C154 128 168 104 198 156"
        fill="none"
        stroke="#FF5C49"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </Scene>
  )
}

function Kurta() {
  return (
    <Scene bg="#FFE7A0">
      <path
        d="M124 28 L160 52 L196 28 L230 54 L214 70 L206 214 L114 214 L106 70 L90 54 Z"
        fill="#FFF6EA"
        stroke="#241833"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="150" cy="108" r="8" fill="#FF5C49" />
      <circle cx="176" cy="132" r="7" fill="#2A3ED4" />
      <circle cx="146" cy="160" r="6" fill="#C9B4FF" />
      <circle cx="184" cy="176" r="8" fill="#FF5C49" />
      <path d="M160 70 V96" stroke="#241833" strokeWidth="3" strokeLinecap="round" />
    </Scene>
  )
}

function Tee() {
  return (
    <Scene bg="#E4DCFF">
      <path
        d="M98 62 L132 78 L160 62 L188 78 L222 62 L236 92 L206 104 L200 188 L120 188 L114 104 L84 92 Z"
        fill="#FFFDF9"
        stroke="#241833"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="142" cy="118" r="7" fill="#2A3ED4" />
      <circle cx="168" cy="136" r="7" fill="#2A3ED4" />
      <circle cx="150" cy="158" r="7" fill="#2A3ED4" />
      <circle cx="180" cy="112" r="5" fill="#FF5C49" />
    </Scene>
  )
}

function Print() {
  return (
    <Scene bg="#D9E2FF">
      <rect x="78" y="28" width="164" height="184" rx="8" fill="#FFFDF9" stroke="#241833" strokeWidth="3" />
      <rect x="94" y="44" width="132" height="152" fill="#1C2E9E" />
      <circle cx="168" cy="108" r="28" fill="#FFE14A" />
      <circle cx="118" cy="72" r="3" fill="#FFF6EA" />
      <circle cx="196" cy="80" r="2.5" fill="#FFF6EA" />
      <circle cx="128" cy="150" r="2" fill="#FFF6EA" />
      <circle cx="188" cy="156" r="3" fill="#FF5C49" />
    </Scene>
  )
}

function Vase() {
  return (
    <Scene bg="#F4ECFF">
      <ellipse cx="160" cy="204" rx="70" ry="10" fill="rgba(36,24,51,0.08)" />
      <path
        d="M132 108 C120 108 108 128 112 160 C116 196 136 206 160 206 C184 206 204 196 208 160 C212 128 200 108 188 108 Z"
        fill="#C9B4FF"
        stroke="#241833"
        strokeWidth="3"
      />
      <rect x="140" y="92" width="40" height="20" rx="6" fill="#FFFDF9" stroke="#241833" strokeWidth="3" />
      <path d="M148 92 C146 60 130 48 122 36" fill="none" stroke="#2A3ED4" strokeWidth="3" strokeLinecap="round" />
      <path d="M172 92 C176 58 196 50 204 34" fill="none" stroke="#FF5C49" strokeWidth="3" strokeLinecap="round" />
      <circle cx="120" cy="32" r="8" fill="#FFE14A" />
      <circle cx="206" cy="30" r="9" fill="#FF5C49" />
    </Scene>
  )
}

function Hanging() {
  return (
    <Scene bg="#FFE14A">
      <path d="M70 46 H250" stroke="#241833" strokeWidth="4" strokeLinecap="round" />
      <rect x="96" y="46" width="128" height="140" fill="#FFF6EA" stroke="#241833" strokeWidth="3" />
      <rect x="96" y="46" width="32" height="140" fill="#FF5C49" />
      <rect x="160" y="46" width="28" height="140" fill="#2A3ED4" />
      <rect x="188" y="46" width="36" height="140" fill="#C9B4FF" />
      <path d="M112 186 V214 M144 186 V208 M176 186 V216 M204 186 V206" stroke="#241833" strokeWidth="3" strokeLinecap="round" />
      <circle cx="112" cy="216" r="4" fill="#241833" />
      <circle cx="144" cy="210" r="4" fill="#241833" />
      <circle cx="176" cy="218" r="4" fill="#241833" />
      <circle cx="204" cy="208" r="4" fill="#241833" />
    </Scene>
  )
}

function Hoops() {
  return (
    <Scene bg="#2A3ED4">
      <circle cx="124" cy="120" r="48" fill="none" stroke="#FFE14A" strokeWidth="12" />
      <circle cx="196" cy="120" r="48" fill="none" stroke="#FFF6EA" strokeWidth="12" />
      <circle cx="124" cy="78" r="6" fill="#FF5C49" />
      <circle cx="196" cy="78" r="6" fill="#FF5C49" />
    </Scene>
  )
}

function Tote() {
  return (
    <Scene bg="#FF5C49">
      <path d="M118 78 H202" fill="none" stroke="#241833" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M108 96 H212 L198 206 H122 Z"
        fill="#FFF6EA"
        stroke="#241833"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M128 96 V78 Q160 48 192 78 V96" fill="none" stroke="#241833" strokeWidth="4" />
      <rect x="138" y="128" width="44" height="36" rx="6" fill="#FFE14A" stroke="#241833" strokeWidth="3" />
    </Scene>
  )
}

function Scarf() {
  return (
    <Scene bg="#C9B4FF">
      <path
        d="M40 70 C100 40 140 120 200 80 C250 48 280 90 300 70 L290 130 C230 160 180 80 120 130 C80 164 50 120 30 140 Z"
        fill="#FFF6EA"
        stroke="#241833"
        strokeWidth="3"
      />
      <path
        d="M36 150 C110 110 150 190 220 146 C270 114 286 160 306 150"
        fill="none"
        stroke="#FF5C49"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="70" cy="58" r="10" fill="#FFE14A" />
    </Scene>
  )
}

function Portrait() {
  return (
    <Scene bg="#FFE8C2">
      <rect x="86" y="24" width="148" height="192" rx="12" fill="#FFFDF9" stroke="#241833" strokeWidth="3" />
      <path
        d="M118 118 Q122 70 160 66 Q202 70 204 122 Q184 92 160 94 Q134 92 118 118"
        fill="#FF5C49"
      />
      <circle cx="160" cy="118" r="36" fill="#FFF1DE" stroke="#241833" strokeWidth="3" />
      <circle cx="148" cy="114" r="3.5" fill="#241833" />
      <circle cx="174" cy="114" r="3.5" fill="#241833" />
      <path d="M150 132 Q160 140 172 132" fill="none" stroke="#241833" strokeWidth="3" strokeLinecap="round" />
      <circle cx="142" cy="126" r="5" fill="#FFB3A8" />
      <circle cx="180" cy="126" r="5" fill="#FFB3A8" />
      <path d="M128 168 Q160 196 194 168" fill="#2A3ED4" />
    </Scene>
  )
}

function Letters() {
  return (
    <Scene bg="#FFFDF9">
      <circle cx="168" cy="124" r="78" fill="#FF5C49" />
      <circle cx="78" cy="48" r="16" fill="#FFE14A" />
      <text
        x="168"
        y="148"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="86"
        fontWeight="560"
        fill="#241833"
      >
        Aa
      </text>
      <path d="M96 186 H230" stroke="#2A3ED4" strokeWidth="8" strokeLinecap="round" />
    </Scene>
  )
}

const scenes = {
  shirt: Shirt,
  kurta: Kurta,
  tee: Tee,
  print: Print,
  vase: Vase,
  hanging: Hanging,
  hoops: Hoops,
  tote: Tote,
  scarf: Scarf,
  portrait: Portrait,
  letters: Letters,
}

export default function ProductVisual({ art }) {
  const Artwork = scenes[art] ?? Shirt

  return (
    <div className="artwork">
      <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Artwork />
      </svg>
    </div>
  )
}
