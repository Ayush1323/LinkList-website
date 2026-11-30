/** Original illustration: data orbits inside the browser; the cloud, analytics and AI stay outside, crossed out. */
export default function PrivacyArt({ className = '' }) {
  return (
    <svg viewBox="0 0 560 440" className={className} role="img" aria-label="Illustration: your data stays inside your browser. Servers, analytics and AI services outside the browser are crossed out.">
      <defs>
        <linearGradient id="pa-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1b2440" /><stop offset="1" stopColor="#10182b" /></linearGradient>
        <linearGradient id="pa-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#38BDF8" /></linearGradient>
        <radialGradient id="pa-glow"><stop offset="0" stopColor="#6366F1" stopOpacity=".55" /><stop offset="1" stopColor="#6366F1" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="280" cy="226" r="200" fill="url(#pa-glow)" />
      {/* boundary */}
      <ellipse data-pa-ring cx="280" cy="226" rx="186" ry="150" fill="none" stroke="#6366F1" strokeOpacity=".5" strokeDasharray="4 8" />
      {/* browser */}
      <g>
        <rect x="140" y="126" width="280" height="200" rx="18" fill="url(#pa-b)" stroke="rgba(255,255,255,.16)" />
        <path d="M140 144a18 18 0 0118-18h244a18 18 0 0118 18v14H140z" fill="#202b4a" />
        <circle cx="160" cy="146" r="4" fill="#fb7185" /><circle cx="174" cy="146" r="4" fill="#fbbf24" /><circle cx="188" cy="146" r="4" fill="#34d399" />
        <rect x="204" y="139" width="150" height="13" rx="6.5" fill="#0b1226" />
        <rect x="166" y="180" width="120" height="9" rx="4.5" fill="#334155" />
        <rect x="166" y="198" width="170" height="7" rx="3.5" fill="#1f2a44" /><rect x="166" y="212" width="150" height="7" rx="3.5" fill="#1f2a44" />
        <rect x="166" y="238" width="96" height="62" rx="10" fill="#151e36" stroke="#2a3657" />
        <rect x="274" y="238" width="96" height="62" rx="10" fill="#151e36" stroke="#2a3657" />
        {/* shield */}
        <g data-pa-shield transform="translate(330 168)">
          <path d="M28 0l26 9v19c0 17-11 29-26 35C13 57 2 45 2 28V9z" fill="url(#pa-s)" />
          <path d="M17 31l8 8 15-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      {/* orbiting local data */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} data-pa-orb style={{ transformOrigin: '280px 226px' }} transform={`rotate(${i * 60} 280 226)`}>
          <rect x="452" y="216" width="22" height="20" rx="6" fill={['#6366F1', '#38BDF8', '#A78BFA'][i % 3]} opacity=".9" />
        </g>
      ))}
      {/* outside: cloud, analytics, AI - crossed out */}
      {[[60, 52, 'Servers'], [478, 60, 'Analytics'], [70, 398, 'AI APIs'], [488, 392, 'Tracking']].map(([x, y, label]) => (
        <g key={label} transform={`translate(${x} ${y})`} opacity=".85">
          <rect x="-44" y="-17" width="88" height="34" rx="17" fill="#0b1226" stroke="rgba(248,113,113,.45)" />
          <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="600" fill="#94a3b8" fontFamily="Inter Variable, sans-serif">{label}</text>
          <path d="M-36 0H36" stroke="#f87171" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
