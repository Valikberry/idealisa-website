import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function SubHeader({ active }) {
  const linkStyle = (isActive) => ({
    color: isActive ? '#F0C447' : '#FFFFFF',
    fontSize: '14.5px',
    fontWeight: isActive ? 700 : 600,
  });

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
          <Logo size={28} lineColor="#FFFFFF" />
          <span className="font-serif-display" style={{ fontWeight: 700, fontSize: '21px', color: '#FFFFFF' }}>
            Ideal<span style={{ color: '#F0C447' }}>Isa</span>
          </span>
        </Link>
        <nav style={{ display: 'flex', gap: '34px' }}>
          <Link to="/who-we-are" style={linkStyle(active === 'who')}>Who We Are</Link>
          <Link to="/what-we-do" style={linkStyle(active === 'what')}>What We Do</Link>
          <Link to="/#services" style={linkStyle(false)}>Services</Link>
          <Link to="/#contact" style={linkStyle(false)}>Contact Us</Link>
        </nav>
        <Link
          to="/"
          style={{
            fontSize: '13px', fontWeight: 700, color: '#FFFFFF',
            border: '1px solid rgba(255,255,255,0.3)', borderRadius: '100px', padding: '8px 16px',
          }}
        >
          ← Back home
        </Link>
      </header>
      <div style={{ height: '66px' }} />
    </>
  );
}
