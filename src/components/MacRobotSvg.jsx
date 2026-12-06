function MacRobotSvg({
  eyeX = 0,
  eyeY = 0,
  isWaving = false,
  isThinking = false,
  isSleeping = false,
  isHappy = false,
}) {
  return (
    <svg
      className={`mac-robot-svg ${isWaving ? 'waving' : ''} ${isThinking ? 'thinking' : ''} ${isSleeping ? 'sleeping' : ''}`}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="robotBodyGrad" x1="28" y1="20" x2="94" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#eef2f9" />
          <stop offset="100%" stopColor="#cfd8e8" />
        </linearGradient>

        <linearGradient id="robotHeadGrad" x1="30" y1="16" x2="92" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f3f6fc" />
          <stop offset="100%" stopColor="#d4ddeb" />
        </linearGradient>

        <linearGradient id="robotVisorGrad" x1="34" y1="32" x2="86" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0b1120" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <linearGradient id="robotEyeGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64d2ff" />
          <stop offset="100%" stopColor="#0a84ff" />
        </linearGradient>

        <linearGradient id="robotArmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>

        <filter id="eyeBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft floating ground shadow */}
      <ellipse className="robot-shadow" cx="60" cy="111" rx="22" ry="4.5" fill="rgba(15, 23, 42, 0.16)" />

      {/* Main floating robot group */}
      <g className="robot-float-group">
        {/* Top Antenna */}
        <line x1="60" y1="22" x2="60" y2="12" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
        <circle
          className="robot-antenna-bulb"
          cx="60"
          cy="10"
          r="4.2"
          fill={isSleeping ? '#64748b' : '#38bdf8'}
        />

        {/* Left Arm */}
        <g className="robot-arm-left">
          <rect
            x="19"
            y="68"
            width="11"
            height="24"
            rx="5.5"
            transform="rotate(14 24.5 72)"
            fill="url(#robotArmGrad)"
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="1"
          />
        </g>

        {/* Right Arm (waves naturally from shoulder) */}
        <g className="robot-arm-right">
          <rect
            x="90"
            y="68"
            width="11"
            height="24"
            rx="5.5"
            transform="rotate(-14 95.5 72)"
            fill="url(#robotArmGrad)"
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="1"
          />
        </g>

        {/* Torso Capsule */}
        <path
          d="M36 69 C36 66 84 66 84 69 L81 92 C79.5 101 71 105 60 105 C49 105 40.5 101 39 92 Z"
          fill="url(#robotBodyGrad)"
          stroke="rgba(148, 163, 184, 0.35)"
          strokeWidth="1.2"
        />
        {/* Subtle chest accent pill */}
        <rect
          className="robot-chest-light"
          x="52"
          y="78"
          width="16"
          height="5"
          rx="2.5"
          fill={isSleeping ? '#94a3b8' : 'url(#robotEyeGlow)'}
          opacity={isSleeping ? '0.45' : '0.85'}
        />

        {/* Head */}
        <rect
          x="26"
          y="21"
          width="68"
          height="46"
          rx="22"
          fill="url(#robotHeadGrad)"
          stroke="rgba(148, 163, 184, 0.35)"
          strokeWidth="1.2"
        />
        {/* Glossy top highlight */}
        <path
          d="M40 26 C48 23 72 23 80 26"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Dark Glass Visor */}
        <rect
          x="33"
          y="29"
          width="54"
          height="30"
          rx="14"
          fill="url(#robotVisorGrad)"
        />
        {/* Subtle visor glass sheen */}
        <path
          d="M41 33 C50 31 66 31 76 33"
          stroke="rgba(255, 255, 255, 0.16)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Dynamic Face Group (tracks cursor) */}
        <g
          className="robot-face-track"
          style={{ transform: `translate(${eyeX.toFixed(2)}px, ${eyeY.toFixed(2)}px)` }}
          filter="url(#eyeBlur)"
        >
          {isThinking ? (
            <g className="robot-thinking-dots">
              <circle className="think-dot d1" cx="48" cy="44" r="3.4" fill="#64d2ff" />
              <circle className="think-dot d2" cx="60" cy="44" r="3.4" fill="#0a84ff" />
              <circle className="think-dot d3" cx="72" cy="44" r="3.4" fill="#a78bfa" />
            </g>
          ) : isSleeping ? (
            <g stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path d="M43 44 Q48 49 53 44" />
              <path d="M67 44 Q72 49 77 44" />
            </g>
          ) : isHappy ? (
            <g stroke="url(#robotEyeGlow)" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M43 45 Q48 38 53 45" />
              <path d="M67 45 Q72 38 77 45" />
              <path d="M55 51 Q60 54.5 65 51" strokeWidth="2" opacity="0.85" />
            </g>
          ) : (
            <g className="robot-eyes-blink">
              <rect x="44" y="38.5" width="8.5" height="11" rx="4.25" fill="url(#robotEyeGlow)" />
              <rect x="67.5" y="38.5" width="8.5" height="11" rx="4.25" fill="url(#robotEyeGlow)" />
              <circle cx="46.8" cy="41.5" r="1.5" fill="#ffffff" opacity="0.9" />
              <circle cx="70.3" cy="41.5" r="1.5" fill="#ffffff" opacity="0.9" />
            </g>
          )}
        </g>
      </g>
    </svg>
  )
}

export default MacRobotSvg
