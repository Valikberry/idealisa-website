import SubHeader from '../components/SubHeader';
import MinimalFooter from '../components/MinimalFooter';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { SERVICES_STATIC } from '../content';

export default function WhatWeDo() {
  useDocumentHead('What We Do | IdealIsa');

  return (
    <div style={{ background: '#FFFFFF', color: '#1A1A1A', fontFamily: "'Manrope', sans-serif", width: '100%', overflowX: 'hidden' }}>
      <SubHeader active="what" />

      <section style={{ padding: '110px 6vw 30px', maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '2px', color: '#F0C447', textTransform: 'uppercase', marginBottom: '16px' }}>What We Do</div>
        <h1 className="font-serif-display" style={{ fontWeight: 700, fontSize: 'clamp(32px,4.6vw,52px)', lineHeight: 1.2, margin: 0, color: '#3B1F1F' }}>
          Three disciplines, one strategy
        </h1>
      </section>

      <section style={{ padding: '70px 6vw 110px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto' }}>
          {SERVICES_STATIC.map((s) => (
            <div key={s.title} style={{ background: '#FFFFFF', border: '1px solid rgba(59,31,31,0.12)', borderRadius: '16px', padding: '36px 30px', boxShadow: '0 4px 20px rgba(59,31,31,0.05)' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: 'rgba(240,196,71,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #F0C447' }} />
              </div>
              <h3 className="font-serif-display" style={{ fontWeight: 600, fontSize: '21px', margin: '0 0 12px', color: '#3B1F1F' }}>{s.title}</h3>
              <p style={{ color: '#5A5148', fontSize: '14.5px', lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
