interface CircuitDiagramProps {
  type: 'three-phase' | 'ohms-law';
}

export function CircuitDiagram({ type }: CircuitDiagramProps) {
  if (type === 'three-phase') {
    return (
      <svg
        viewBox="0 0 440 240"
        className="circuit-svg"
        role="img"
        aria-label="Illustrative diagram of a three-phase sequence indicator circuit using two bulbs and a capacitor connected across R, Y, and B phases"
      >
        <defs>
          <pattern id="grid-3p" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#14243D" strokeWidth="0.4" strokeOpacity="0.08" />
          </pattern>
        </defs>
        <rect width="440" height="240" rx="10" fill="#FFFCF6" />
        <rect width="440" height="240" rx="10" fill="url(#grid-3p)" />

        {/* Concept label */}
        <rect x="272" y="14" width="152" height="22" rx="4" fill="#F1EAE0" stroke="#E4DACE" />
        <text x="348" y="29" textAnchor="middle" className="svg-tag">
          ILLUSTRATIVE SCHEMATIC
        </text>

        {/* Three-phase supply box */}
        <rect x="20" y="42" width="76" height="156" rx="8" fill="#FFFCF6" stroke="#14243D" strokeWidth="1.6" />
        <text x="58" y="62" textAnchor="middle" className="svg-label-bold">
          3-Phase
        </text>
        <text x="58" y="76" textAnchor="middle" className="svg-label-muted">
          Supply
        </text>

        {/* Phase terminals R, Y, B */}
        <circle cx="96" cy="96" r="4.5" fill="#D99A54" />
        <text x="64" y="100" textAnchor="middle" className="svg-phase-r">
          R
        </text>

        <circle cx="96" cy="136" r="4.5" fill="#6E9AB5" />
        <text x="64" y="140" textAnchor="middle" className="svg-phase-y">
          Y
        </text>

        <circle cx="96" cy="176" r="4.5" fill="#14243D" />
        <text x="64" y="180" textAnchor="middle" className="svg-phase-b">
          B
        </text>

        {/* R branch: Capacitor C */}
        <line x1="100" y1="96" x2="188" y2="96" stroke="#14243D" strokeWidth="2" />
        <line x1="188" y1="81" x2="188" y2="111" stroke="#D99A54" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="200" y1="81" x2="200" y2="111" stroke="#D99A54" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="200" y1="96" x2="322" y2="96" stroke="#14243D" strokeWidth="2" />
        <line x1="322" y1="96" x2="322" y2="136" stroke="#14243D" strokeWidth="2" />
        <text x="194" y="72" textAnchor="middle" className="svg-label-bold">
          Capacitor (C)
        </text>

        {/* Y branch: Bulb 1 */}
        <line x1="100" y1="136" x2="178" y2="136" stroke="#14243D" strokeWidth="2" />
        <circle cx="194" cy="136" r="16" fill="#FAF0E2" stroke="#D99A54" strokeWidth="2" />
        <line x1="183" y1="125" x2="205" y2="147" stroke="#D99A54" strokeWidth="1.8" />
        <line x1="205" y1="125" x2="183" y2="147" stroke="#D99A54" strokeWidth="1.8" />
        <line x1="210" y1="136" x2="322" y2="136" stroke="#14243D" strokeWidth="2" />
        <text x="252" y="128" textAnchor="middle" className="svg-label-bold">
          Bulb 1
        </text>

        {/* B branch: Bulb 2 */}
        <line x1="100" y1="176" x2="178" y2="176" stroke="#14243D" strokeWidth="2" />
        <circle cx="194" cy="176" r="16" fill="#EEF4F8" stroke="#6E9AB5" strokeWidth="2" />
        <line x1="183" y1="165" x2="205" y2="187" stroke="#14243D" strokeWidth="1.8" />
        <line x1="205" y1="165" x2="183" y2="187" stroke="#14243D" strokeWidth="1.8" />
        <line x1="210" y1="176" x2="322" y2="176" stroke="#14243D" strokeWidth="2" />
        <line x1="322" y1="176" x2="322" y2="136" stroke="#14243D" strokeWidth="2" />
        <text x="252" y="168" textAnchor="middle" className="svg-label-bold">
          Bulb 2
        </text>

        {/* Common Star Point N */}
        <circle cx="322" cy="136" r="5" fill="#14243D" />
        <text x="342" y="132" className="svg-label-bold">
          Star Point
        </text>
        <text x="342" y="147" className="svg-label-muted">
          (N)
        </text>

        {/* Footer note inside diagram */}
        <text x="220" y="224" textAnchor="middle" className="svg-caption">
          Brightness difference between Bulb 1 &amp; Bulb 2 indicates R-Y-B vs R-B-Y sequence
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 440 240"
      className="circuit-svg"
      role="img"
      aria-label="Illustrative diagram of an Ohm's Law circuit showing a voltage source, current flow arrow, and resistor"
    >
      <defs>
        <pattern id="grid-ohm" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#14243D" strokeWidth="0.4" strokeOpacity="0.08" />
        </pattern>
      </defs>
      <rect width="440" height="240" rx="10" fill="#FFFCF6" />
      <rect width="440" height="240" rx="10" fill="url(#grid-ohm)" />

      {/* Concept label */}
      <rect x="272" y="14" width="152" height="22" rx="4" fill="#F1EAE0" stroke="#E4DACE" />
      <text x="348" y="29" textAnchor="middle" className="svg-tag">
        ILLUSTRATIVE SCHEMATIC
      </text>

      {/* Top wire + Current arrow */}
      <line x1="94" y1="68" x2="346" y2="68" stroke="#14243D" strokeWidth="2.2" />
      <polygon points="228,68 214,61 214,75" fill="#D99A54" />
      <text x="220" y="52" textAnchor="middle" className="svg-label-accent">
        Current (I)
      </text>

      {/* Bottom wire */}
      <line x1="94" y1="186" x2="346" y2="186" stroke="#14243D" strokeWidth="2.2" />

      {/* Left vertical branch: Voltage Source */}
      <line x1="94" y1="68" x2="94" y2="112" stroke="#14243D" strokeWidth="2.2" />
      <line x1="94" y1="142" x2="94" y2="186" stroke="#14243D" strokeWidth="2.2" />
      {/* Battery plates */}
      <line x1="74" y1="112" x2="114" y2="112" stroke="#14243D" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="82" y1="122" x2="106" y2="122" stroke="#6E9AB5" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="74" y1="132" x2="114" y2="132" stroke="#14243D" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="82" y1="142" x2="106" y2="142" stroke="#6E9AB5" strokeWidth="2.6" strokeLinecap="round" />
      <text x="64" y="108" textAnchor="middle" className="svg-label-bold">
        +
      </text>
      <text x="64" y="150" textAnchor="middle" className="svg-label-bold">
        −
      </text>
      <text x="44" y="124" textAnchor="middle" className="svg-label-bold">
        V
      </text>
      <text x="44" y="138" textAnchor="middle" className="svg-label-muted">
        Source
      </text>

      {/* Right vertical branch: Resistor R */}
      <line x1="346" y1="68" x2="346" y2="95" stroke="#14243D" strokeWidth="2.2" />
      <polyline
        points="346,95 336,101 356,111 336,121 356,131 336,141 356,151 346,157"
        fill="none"
        stroke="#D99A54"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <line x1="346" y1="157" x2="346" y2="186" stroke="#14243D" strokeWidth="2.2" />
      <text x="382" y="124" textAnchor="middle" className="svg-label-bold">
        R
      </text>
      <text x="382" y="139" textAnchor="middle" className="svg-label-muted">
        Resistor
      </text>

      {/* Center Ohm's Law formula box */}
      <rect x="148" y="98" width="144" height="58" rx="8" fill="#FFFCF6" stroke="#E4DACE" strokeWidth="1.5" />
      <text x="220" y="124" textAnchor="middle" className="svg-formula">
        V = I × R
      </text>
      <text x="220" y="143" textAnchor="middle" className="svg-label-muted">
        Ohm&apos;s Law Relationship
      </text>

      {/* Footer note inside diagram */}
      <text x="220" y="224" textAnchor="middle" className="svg-caption">
        Voltage (V) is proportional to current (I) for constant resistance (R)
      </text>
    </svg>
  );
}
