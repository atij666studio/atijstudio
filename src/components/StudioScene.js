// Original drawing: the studio cat playing guitar in front of an amp, with
// a few mixer channels. Plain SVG, so it can be swapped for commissioned art.
const ink = "#231b17";

export default function StudioScene({ say }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-2">
      {say && <p className="bubble -rotate-3">{say}</p>}
      <svg viewBox="0 0 420 360" className="w-full" role="img" aria-label="Cartoon cat playing an electric guitar beside an amp and a mixing desk">
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          {/* amp head and cabinet */}
          <rect x="205" y="70" width="195" height="62" rx="8" fill="#e4432f" />
          <rect x="217" y="82" width="171" height="24" rx="4" fill="#fffaf0" />
          {[235, 265, 295, 325, 355].map((x) => (
            <g key={x}>
              <circle cx={x} cy="94" r="8" fill="#ffcf3f" strokeWidth="3" />
              <path d={`M${x} 94 l4 -6`} strokeWidth="2.5" />
            </g>
          ))}
          <rect x="205" y="138" width="195" height="150" rx="8" fill="#3a2d28" />
          {[255, 350].flatMap((x) =>
            [176, 250].map((y) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="31" fill="#5d5049" />
                <circle cx={x} cy={y} r="9" fill={ink} />
              </g>
            ))
          )}

          {/* cat */}
          <path d="M68 202 Q60 270 76 300 L166 300 Q184 260 168 202Z" fill="#8ed1d6" />
          <path d="M66 112 L60 54 L98 82 Q118 76 138 83 L176 55 L170 114 Q188 148 170 178 Q150 208 118 206 Q84 208 66 177 Q50 146 66 112Z" fill="#fffaf0" />
          <path d="M58 140 Q52 66 118 62 Q184 64 180 142" fill="none" strokeWidth="9" />
          <rect x="42" y="122" width="26" height="46" rx="12" fill="#e4432f" />
          <rect x="170" y="122" width="26" height="46" rx="12" fill="#e4432f" />
          <path d="M87 139 q10 -12 20 0 M132 139 q10 -12 20 0" fill="none" />
          <ellipse cx="119" cy="169" rx="9" ry="11" fill="#a9321c" />

          {/* guitar: neck, headstock, body, strings */}
          <path d="M148 250 L296 168 L306 186 L160 270Z" fill="#d9a766" />
          <path d="M292 168 L338 136 Q352 140 346 156 L306 188Z" fill="#231b17" />
          <path d="M175 244 l9 16 M200 230 l9 16 M225 216 l9 16 M250 202 l9 16 M274 189 l9 16" strokeWidth="2" />
          <path d="M60 262 Q70 226 110 240 Q132 250 150 226 Q172 222 168 250 Q196 268 176 296 Q160 322 126 310 Q104 330 76 316 Q46 296 60 262Z" fill="#ffcf3f" />
          <path d="M92 270 l22 -12 12 22 -22 12Z M122 255 l16 -9 12 22 -16 9Z" fill="#fffaf0" strokeWidth="3" />
          <path d="M84 292 L336 150 M90 300 L340 156" fill="none" strokeWidth="1.5" />
          <circle cx="146" cy="292" r="7" fill="#fffaf0" strokeWidth="3" />
          {/* paws */}
          <ellipse cx="104" cy="262" rx="17" ry="13" fill="#fffaf0" />
          <ellipse cx="240" cy="205" rx="14" ry="16" fill="#fffaf0" />

          {/* mixing desk */}
          <path d="M214 296 L398 296 L410 352 L202 352Z" fill="#fffaf0" />
          {[232, 262, 292, 322, 352, 382].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 308 V342`} />
              <rect x={x - 8} y={[322, 311, 330, 316, 308, 326][i]} width="16" height="9" rx="2" fill={i === 5 ? "#e4432f" : "#8ed1d6"} strokeWidth="3" />
            </g>
          ))}
          <path d="M20 352 H202" />
        </g>
        <g fill={ink} fontSize="30" fontWeight="700">
          <text x="8" y="100">♪</text>
          <text x="182" y="46">♫</text>
        </g>
      </svg>
    </div>
  );
}
