function Logo({ altText = 'FinTrack Logo', width = 134, height = 36 }) {
  return (
    <span className="logo-mark" role="img" aria-label={altText} style={{ width, height }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 134 36" width={width} height={height} aria-hidden="true">
        <rect x="0" y="1" width="34" height="34" rx="10" fill="#1c704f" />
        <path d="M8 22l7-8 5 5 7-9" fill="none" stroke="#fff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26.7" cy="10.2" r="2.2" fill="#c8f3b1" />
        <text x="43" y="25" className="logo-mark__text" fontFamily="Plus Jakarta Sans, Inter, Arial, sans-serif" fontSize="22" fontWeight="800" letterSpacing="-1">FinTrack</text>
      </svg>
    </span>
  );
}

export default Logo;
