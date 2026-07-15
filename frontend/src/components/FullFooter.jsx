import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function FullFooter({ t }) {
  return (
    <footer id="contact" style={{ padding: '70px 6vw 40px', backgroundColor: '#000000' }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto', display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '44px',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Logo size={26} lineColor="#FEFCF8" />
            <span className="font-serif-display" style={{ fontWeight: 700, fontSize: '19px', color: '#FEFCF8' }}>
              Ideal<span style={{ color: '#F0C447' }}>Isa</span>
            </span>
          </div>
          <p style={{ color: '#C9BCB0', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px', margin: 0 }}>{t.address}</p>
        </div>

        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#F0C447', marginBottom: '16px' }}>{t.footerCompany}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: '#E4DACB' }}>
            <Link to="/who-we-are" style={{ color: '#E4DACB' }}>{t.footerAbout}</Link>
            <Link to="/what-we-do" style={{ color: '#E4DACB' }}>{t.navWhat}</Link>
            <a href="#contact" style={{ color: '#E4DACB' }}>{t.navContact}</a>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#F0C447', marginBottom: '16px' }}>{t.navServices}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: '#E4DACB' }}>
            <span>{t.svcStrategy}</span>
            <span>{t.svcComm}</span>
            <span>{t.svcProject}</span>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#F0C447', marginBottom: '16px' }}>Blog</div>
          <p style={{ color: '#C9BCB0', fontSize: '13.5px', lineHeight: 1.6, margin: '0 0 14px' }}>{t.blogText}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: '#E4DACB' }}>
            <a href="mailto:geral@idealisa.ao" style={{ color: '#E4DACB' }}>geral@idealisa.ao</a>
            <a href="https://instagram.com/idealisa.ao" target="_blank" rel="noreferrer" style={{ color: '#E4DACB' }}>@idealisa.ao</a>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px', margin: '50px auto 0', paddingTop: '26px',
        borderTop: '1px solid rgba(254,252,248,0.12)', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px',
      }}>
        <span className="font-serif-display" style={{ fontStyle: 'italic', fontSize: '16px', color: '#F0C447' }}>{t.tagline}</span>
        <span style={{ fontSize: '12.5px', color: '#9C8F80' }}>© 2026 IdealIsa.</span>
      </div>
    </footer>
  );
}
