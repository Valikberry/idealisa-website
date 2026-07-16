import Logo from './Logo';

export default function HomeHeader({ t, lang, setLang, mobileMenuOpen, setMobileMenuOpen }) {
  const knobLeft = lang === 'pt' ? '3px' : '43px';
  const enColor = lang === 'en' ? '#FFFFFF' : '#1A1A1A';
  const ptColor = lang === 'pt' ? '#FFFFFF' : '#1A1A1A';

  const navItems = [t.navWho, t.navWhat, t.navServices, t.navContact];

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
          display: 'flex', justifyContent: 'center',
          padding: '18px 5vw', background: '#000000',
        }}
      >
        <div style={{ width: '100%', maxWidth: '1040px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Logo size={28} lineColor="#FFFFFF" showFilament />
            <span className="font-serif-display" style={{ fontWeight: 700, fontSize: '21px', color: '#FFFFFF' }}>
              Ideal<span style={{ color: '#F0C447' }}>Isa</span>
            </span>
          </div>

          <nav className="hidden md:flex" style={{ gap: '34px' }}>
            {navItems.map((label) => (
              <span key={label} style={{ color: '#FFFFFF', fontSize: '14.5px', fontWeight: 600, cursor: 'default' }}>{label}</span>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              position: 'relative', display: 'flex', alignItems: 'center', background: '#FFFFFF',
              border: '1px solid rgba(0,0,0,0.15)', borderRadius: '100px', padding: '3px', width: '84px',
            }}>
              <div style={{
                position: 'absolute', top: '3px', bottom: '3px', left: knobLeft, width: '38px',
                background: '#2E7D32', borderRadius: '100px', transition: 'left 0.2s ease',
              }} />
              <button
                onClick={() => setLang('pt')}
                style={{
                  position: 'relative', zIndex: 1, border: 'none', background: 'transparent', color: ptColor,
                  fontSize: '13px', fontWeight: 700, padding: '6px 0', width: '38px', borderRadius: '100px', cursor: 'pointer',
                }}
              >
                PT
              </button>
              <button
                onClick={() => setLang('en')}
                style={{
                  position: 'relative', zIndex: 1, border: 'none', background: 'transparent', color: enColor,
                  fontSize: '13px', fontWeight: 700, padding: '6px 0', width: '38px', borderRadius: '100px', cursor: 'pointer',
                }}
              >
                EN
              </button>
            </div>

            <button
              className="flex md:hidden"
              onClick={() => setMobileMenuOpen((v) => !v)}
              style={{ flexDirection: 'column', gap: '5px', background: 'transparent', border: 'none', cursor: 'pointer', padding: '6px' }}
            >
              <span style={{ width: '22px', height: '2px', background: '#FFFFFF' }} />
              <span style={{ width: '22px', height: '2px', background: '#FFFFFF' }} />
              <span style={{ width: '22px', height: '2px', background: '#FFFFFF' }} />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden" style={{
          position: 'fixed', top: '66px', left: 0, right: 0, zIndex: 9998, background: '#000000',
          display: 'flex', flexDirection: 'column', padding: '10px 5vw 24px', gap: '4px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          {navItems.map((label, i) => (
            <span
              key={label}
              style={{
                color: '#FFFFFF', fontSize: '16px', fontWeight: 600, padding: '14px 0', cursor: 'default',
                borderBottom: i < navItems.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}
            >
              {label}
            </span>
          ))}
        </div>
      )}

      <div style={{ height: '66px' }} />
    </>
  );
}
