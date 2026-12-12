function Logo({ width = '170px' }) {
  return (
    <div className="brand-mark" style={{ width }} aria-label="MegaBlog">
      <span className="brand-icon" aria-hidden="true">
        <svg viewBox="0 0 44 44" fill="none">
          <rect width="44" height="44" rx="14" fill="currentColor" />
          <path d="M10 13.5c4.8-.9 8.8.2 12 3.1v15c-3.2-2.9-7.2-4-12-3.1v-15Z" fill="#fff" />
          <path d="M34 13.5c-4.8-.9-8.8.2-12 3.1v15c3.2-2.9 7.2-4 12-3.1v-15Z" fill="#d9f2e8" />
          <path d="M22 16.8v14.8" stroke="#087e68" strokeWidth="1.7" />
          <path d="M13.5 18.2c2.5-.2 4.5.3 6.2 1.5M13.5 22c2.5-.2 4.5.3 6.2 1.5M30.5 18.2c-2.5-.2-4.5.3-6.2 1.5M30.5 22c-2.5-.2-4.5.3-6.2 1.5" stroke="#85b9a8" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-copy">
        <span className="brand-name">Mega<span>Blog</span></span>
        <span className="brand-tagline">Stories that connect</span>
      </span>
    </div>
  )
}

export default Logo
