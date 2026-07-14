import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function HomeHeader({ t, lang, setLang }) {
  const knobLeft = lang === 'en' ? '3px' : '43px';
  const enColor = lang === 'en' ? '#FFFFFF' : '#1A1A1A';
  const ptColor = lang === 'pt' ? '#FFFFFF' : '#1A1A1A';

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 5vw', background: '#000000',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Logo size={28} lineColor="#FFFFFF" showFilament />
          <span className="font-serif-display" style={{ fontWeight: 700, fontSize: '21px', color: '#FFFFFF' }}>
            Ideal<span style={{ color: '#F0C447' }}>Isa</span>
          </span>
        </Link>
        <nav style={{ display: 'flex', gap: '34px' }}>
          <Link to="/who-we-are" style={{ color: '#FFFFFF', fontSize: '14.5px', fontWeight: 600 }}>{t.navWho}</Link>
          <Link to="/what-we-do" style={{ color: '#FFFFFF', fontSize: '14.5px', fontWeight: 600 }}>{t.navWhat}</Link>
          <a href="#services" style={{ color: '#FFFFFF', fontSize: '14.5px', fontWeight: 600 }}>{t.navServices}</a>
          <a href="#contact" style={{ color: '#FFFFFF', fontSize: '14.5px', fontWeight: 600 }}>{t.navContact}</a>
        </nav>
        <div style={{
          position: 'relative', display: 'flex', alignItems: 'center', background: '#FFFFFF',
          border: '1px solid rgba(0,0,0,0.15)', borderRadius: '100px', padding: '3px', width: '84px',
        }}>
          <div style={{
            position: 'absolute', top: '3px', bottom: '3px', left: knobLeft, width: '38px',
            background: '#2E7D32', borderRadius: '100px', transition: 'left 0.2s ease',
          }} />
          <button
            onClick={() => setLang('en')}
            style={{
              position: 'relative', zIndex: 1, border: 'none', background: 'transparent', color: enColor,
              fontSize: '13px', fontWeight: 700, padding: '6px 0', width: '38px', borderRadius: '100px', cursor: 'pointer',
            }}
          >
            EN
          </button>
          <button
            onClick={() => setLang('pt')}
            style={{
              position: 'relative', zIndex: 1, border: 'none', background: 'transparent', color: ptColor,
              fontSize: '13px', fontWeight: 700, padding: '6px 0', width: '38px', borderRadius: '100px', cursor: 'pointer',
            }}
          >
            PT
          </button>
        </div>
      </header>
      <div style={{ height: '66px' }} />
    </>
  );
}
