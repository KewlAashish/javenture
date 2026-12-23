function MountainLandscape() {
  return (
    <svg
      className="mountain-landscape"
      viewBox="0 0 600 300"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="mountain-texture"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <path
            d="M0 0V4"
            stroke="#F8EDCE"
            strokeWidth="1.4"
          />
        </pattern>

        <filter id="landscape-grain">
          <feTurbulence
            baseFrequency="0.52"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>

      <circle
        className="landscape-sun"
        cx="397"
        cy="120"
        r="81"
        fill="#EF743D"
      />

      <g stroke="#FFF4D9" opacity="0.65">
        {[0, 1, 2, 3, 4].map((index) => (
          <path
            key={index}
            d={`M275 ${130 + index * 8}h220`}
          />
        ))}
      </g>

      <path
        fill="#AFC3AC"
        d="M0 258L145 171 171 181 245 112 302 166
          370 138 434 176 578 78 650 126V300H0Z"
      />

      <path
        fill="#397368"
        d="M0 300L171 194 207 202 284 150 303 151
          366 80 387 113 413 132 440 170 476 178
          600 103V300Z"
      />

      <path
        fill="url(#mountain-texture)"
        d="M60 294L284 150 303 151 366 80 341 148
          352 137 320 192 269 220 283 196Z
          M367 84L413 132 440 170 407 145Z"
      />

      <path
        fill="#FFF6DE"
        d="M308 146L366 80 386 113 371 105 377 123
          363 108 340 142 348 117Z"
      />

      <path
        fill="#194D43"
        d="M36 300L226 226 290 231 402 181
          457 197 600 125V300Z"
      />

      <path
        fill="#102F29"
        d="M184 300Q385 247 602 181V301Z"
      />

      <g className="landscape-forest">
        {Array.from({ length: 90 }, (_, index) => {
          const x = 206 + index * 4.5

          const height =
            (9 + Math.sin(index * 45) * 7) *
            (1 + index / 28)

          return (
            <path
              key={index}
              transform={`
                translate(${x} ${300 - index * 1.32})
                scale(${height / 60})
              `}
              fill="#102F29"
              d="M0 -60L-9 -30 -5 -32 -15 -12
                -9 -14 -19 3H19L9 -14 15 -12
                5 -32 9 -30Z"
            />
          )
        })}
      </g>

      <g
        className="landscape-birds"
        stroke="#193C33"
        strokeWidth="2"
        fill="none"
      >
        <path
          d="M193 82q8 -3 14 4q2 -8 12 -10
            M222 58q6 -2 10 3q2 -6 9 -7
            M252 89q6 -1 9 3q2 -5 8 -6"
        />
      </g>

      <rect
        width="600"
        height="300"
        filter="url(#landscape-grain)"
        opacity="0.14"
      />
    </svg>
  )
}

export default MountainLandscape