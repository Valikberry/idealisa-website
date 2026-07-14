import SubHeader from '../components/SubHeader';
import MinimalFooter from '../components/MinimalFooter';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { VALUES_STATIC } from '../content';

export default function WhoWeAre() {
  useDocumentHead('Who We Are | IdealIsa');

  return (
    <div style={{ background: '#FFFFFF', color: '#1A1A1A', fontFamily: "'Manrope', sans-serif", width: '100%', overflowX: 'hidden' }}>
      <SubHeader active="who" />

      <section style={{ padding: '110px 6vw 100px', maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '2px', color: '#F0C447', textTransform: 'uppercase', marginBottom: '16px' }}>Who We Are</div>
        <h1 className="font-serif-display" style={{ fontWeight: 700, fontSize: 'clamp(32px,4.6vw,52px)', lineHeight: 1.2, margin: '0 0 30px', color: '#3B1F1F' }}>
          Strategic partners, from diagnosis to delivery
        </h1>
        <p style={{ fontSize: '18px', lineHeight: 1.75, color: '#4A3428', margin: '0 0 26px' }}>
          IdealIsa is a brand strategy, corporate communication, and project management company based in Luanda, Angola. We work as strategic partners — from first diagnosis through full execution — helping organizations turn ambition into a brand people trust.
        </p>
      </section>

      <section style={{ padding: '80px 6vw 110px', background: '#F8F2E4' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '24px', textAlign: 'center' }}>
          {VALUES_STATIC.map((v) => (
            <div key={v}>
              <div className="font-serif-display" style={{ fontWeight: 700, fontSize: '22px', color: '#3B1F1F', marginBottom: '6px' }}>{v}</div>
            </div>
          ))}
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
