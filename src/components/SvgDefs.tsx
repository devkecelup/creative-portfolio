export function SvgDefs() {
  return (
    <svg
      className="absolute w-0 h-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <g id="star-4-red">
          <path
            d="M32 0 L39 25 L64 32 L39 39 L32 64 L25 39 L0 32 L25 25 Z"
            fill="#B82124"
            stroke="#8F1518"
            strokeWidth="1.5"
          />
          <path
            d="M32 6 L37 27 L58 32 L37 37 L32 58 L27 37 L6 32 L27 27 Z"
            fill="#DA3B39"
            opacity="0.35"
          />
        </g>

        <g id="star-4-blue">
          <path
            d="M32 0 L39 25 L64 32 L39 39 L32 64 L25 39 L0 32 L25 25 Z"
            fill="#004AAD"
            stroke="#002D6E"
            strokeWidth="1.5"
          />
        </g>

        <g id="star-4-yellow">
          <path
            d="M32 0 L39 25 L64 32 L39 39 L32 64 L25 39 L0 32 L25 25 Z"
            fill="#F5C518"
            stroke="#C99B00"
            strokeWidth="1.5"
          />
        </g>

        <g id="metal-clip">
          <rect
            x="18"
            y="16"
            width="36"
            height="16"
            rx="3"
            fill="#D4D8E0"
            stroke="#8F9098"
            strokeWidth="1.5"
          />
          <rect
            x="22"
            y="19"
            width="28"
            height="4"
            rx="1"
            fill="#FFFFFF"
            opacity="0.7"
          />
          <circle
            cx="36"
            cy="10"
            r="8"
            fill="#E2E4E9"
            stroke="#8F9098"
            strokeWidth="2"
          />
          <circle cx="36" cy="10" r="3.5" fill="#5B7AA3" />
        </g>

        {/* Desktop 3-Door School Locker Backdrop (1440x810) */}
        <g id="locker-backdrop-desktop">
          <rect width="1440" height="810" fill="#5B7AA3" />
          <polygon
            points="0,0 520,0 240,810 0,810"
            fill="#FFFFFF"
            opacity="0.08"
          />
          <rect
            x="20"
            y="20"
            width="340"
            height="770"
            fill="#6B8AB3"
            stroke="#3B5375"
            strokeWidth="4"
          />
          <rect
            x="36"
            y="36"
            width="308"
            height="738"
            fill="none"
            stroke="#89A6CB"
            strokeWidth="2"
          />
          <rect
            x="380"
            y="20"
            width="600"
            height="770"
            fill="#54739C"
            stroke="#3B5375"
            strokeWidth="4"
          />
          <rect
            x="400"
            y="36"
            width="560"
            height="738"
            fill="none"
            stroke="#89A6CB"
            strokeWidth="2"
          />
          <rect
            x="1000"
            y="20"
            width="420"
            height="770"
            fill="#5D7CA6"
            stroke="#3B5375"
            strokeWidth="4"
          />
          <rect
            x="1020"
            y="36"
            width="380"
            height="738"
            fill="none"
            stroke="#89A6CB"
            strokeWidth="2"
          />

          <g fill="#3B5375" opacity="0.65">
            <rect x="90" y="150" width="200" height="10" rx="4" />
            <rect x="90" y="175" width="200" height="10" rx="4" />
            <rect x="90" y="200" width="200" height="10" rx="4" />
            <rect x="560" y="150" width="240" height="10" rx="4" />
            <rect x="560" y="175" width="240" height="10" rx="4" />
            <rect x="560" y="200" width="240" height="10" rx="4" />
            <rect x="1110" y="150" width="220" height="10" rx="4" />
            <rect x="1110" y="175" width="220" height="10" rx="4" />
            <rect x="1110" y="200" width="220" height="10" rx="4" />
          </g>

          <g>
            <rect
              x="480"
              y="560"
              width="120"
              height="220"
              rx="4"
              fill="#D8DCE3"
              stroke="#8F9098"
              strokeWidth="2"
            />
            <circle cx="512" cy="630" r="10" fill="#9FA4AE" />
            <path
              d="M545 595 Q565 650 545 710"
              fill="none"
              stroke="#9FA4AE"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <rect
              x="1110"
              y="560"
              width="120"
              height="220"
              rx="4"
              fill="#D8DCE3"
              stroke="#8F9098"
              strokeWidth="2"
            />
            <circle cx="1142" cy="630" r="10" fill="#9FA4AE" />
            <path
              d="M1175 595 Q1195 650 1175 710"
              fill="none"
              stroke="#9FA4AE"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </g>

          <g transform="translate(260, 62)">
            <path
              d="M0 10 L22 0 L44 10 L44 34 Q22 52 0 34 Z"
              fill="#E2E4E9"
              stroke="#2E3037"
              strokeWidth="2"
            />
            <text
              x="22"
              y="30"
              textAnchor="middle"
              fontFamily="var(--font-poppins), Poppins, sans-serif"
              fontSize="14"
              fontWeight="800"
              fill="#2E3037"
            >
              QE
            </text>
          </g>

          <g transform="translate(505, 80)">
            <path
              d="M24 0 L30 18 L48 24 L30 30 L24 48 L18 30 L0 24 L18 18 Z"
              fill="#E9B8C2"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>

          <g transform="translate(1120, 74) rotate(-8)">
            <ellipse
              cx="74"
              cy="30"
              rx="72"
              ry="28"
              fill="#E2E4E9"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text
              x="74"
              y="27"
              textAnchor="middle"
              fontFamily="var(--font-poppins), Poppins, sans-serif"
              fontSize="13"
              fontStyle="italic"
              fontWeight="600"
              fill="#004AAD"
            >
              i don&apos;t know
            </text>
            <text
              x="74"
              y="43"
              textAnchor="middle"
              fontFamily="var(--font-poppins), Poppins, sans-serif"
              fontSize="13"
              fontStyle="italic"
              fontWeight="600"
              fill="#004AAD"
            >
              failures
            </text>
          </g>

          <g
            transform="translate(1250, 390)"
            fontFamily="var(--font-poppins), Poppins, sans-serif"
            fontSize="14"
            fontWeight="600"
          >
            <rect x="0" y="0" width="96" height="24" fill="#425E84" opacity="0.85" />
            <text x="8" y="17" fill="#FFFFFF">
              MONDAY
            </text>
            <rect x="102" y="4" width="96" height="24" fill="#425E84" opacity="0.85" />
            <text x="110" y="21" fill="#FFFFFF">
              TUESDAY
            </text>
            <rect x="44" y="30" width="120" height="24" fill="#425E84" opacity="0.85" />
            <text x="52" y="47" fill="#FFFFFF">
              WEDNESDAY
            </text>
            <rect x="-18" y="60" width="108" height="24" fill="#E2E4E9" />
            <text x="-10" y="77" fill="#191B22">
              THURSDAY
            </text>
            <rect x="96" y="60" width="80" height="24" fill="#E2E4E9" />
            <text x="104" y="77" fill="#191B22">
              FRIDAY
            </text>
            <rect x="18" y="90" width="124" height="24" fill="#425E84" opacity="0.85" />
            <text x="26" y="107" fill="#FFFFFF">
              FIVE DAYS A
            </text>
            <rect x="66" y="120" width="110" height="24" fill="#425E84" opacity="0.85" />
            <text x="74" y="137" fill="#FFFFFF">
              GOING TO
            </text>
          </g>
        </g>

        {/* Mobile 2-Door School Locker Backdrop (480x640) */}
        <g id="locker-backdrop-mobile">
          <rect width="480" height="640" fill="#5B7AA3" />
          <polygon
            points="0,0 240,0 110,640 0,640"
            fill="#FFFFFF"
            opacity="0.08"
          />
          <rect
            x="14"
            y="14"
            width="218"
            height="612"
            fill="#6B8AB3"
            stroke="#3B5375"
            strokeWidth="3"
          />
          <rect
            x="24"
            y="24"
            width="198"
            height="592"
            fill="none"
            stroke="#89A6CB"
            strokeWidth="1.5"
          />
          <rect
            x="248"
            y="14"
            width="218"
            height="612"
            fill="#54739C"
            stroke="#3B5375"
            strokeWidth="3"
          />
          <rect
            x="258"
            y="24"
            width="198"
            height="592"
            fill="none"
            stroke="#89A6CB"
            strokeWidth="1.5"
          />
          <g fill="#3B5375" opacity="0.65">
            <rect x="52" y="80" width="140" height="8" rx="3" />
            <rect x="52" y="98" width="140" height="8" rx="3" />
            <rect x="52" y="116" width="140" height="8" rx="3" />
            <rect x="286" y="80" width="140" height="8" rx="3" />
            <rect x="286" y="98" width="140" height="8" rx="3" />
            <rect x="286" y="116" width="140" height="8" rx="3" />
          </g>
          <g transform="translate(310, 34) rotate(-8)">
            <ellipse
              cx="56"
              cy="22"
              rx="54"
              ry="20"
              fill="#E2E4E9"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <text
              x="56"
              y="20"
              textAnchor="middle"
              fontFamily="var(--font-poppins), Poppins, sans-serif"
              fontSize="10"
              fontStyle="italic"
              fontWeight="600"
              fill="#004AAD"
            >
              i don&apos;t know
            </text>
            <text
              x="56"
              y="32"
              textAnchor="middle"
              fontFamily="var(--font-poppins), Poppins, sans-serif"
              fontSize="10"
              fontStyle="italic"
              fontWeight="600"
              fill="#004AAD"
            >
              failures
            </text>
          </g>
        </g>
      </defs>
    </svg>
  );
}
