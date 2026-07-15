import { useEffect, useState } from 'react';
import HomeHeader from '../components/HomeHeader';
import FullFooter from '../components/FullFooter';
import { useDocumentHead } from '../hooks/useDocumentHead';
import {
  STRINGS, SERVICES, IMPLEMENTATION, VALUES, TRAINING, TECH,
  HERO_WORDS, CLIENTS_INITIAL, CLIENTS_MORE, FAQS,
} from '../content';
import skyline from '../assets/luanda-skyline.png';
import founderPhoto from '../assets/founder-photo.png';

const labelStyle = {
  fontSize: '13px', fontWeight: 700, letterSpacing: '2px', color: '#F0C447',
  textTransform: 'uppercase', marginBottom: '14px',
};

export default function Home() {
  const [lang, setLang] = useState('en');
  const [wordIndex, setWordIndex] = useState(0);
  const [showAllClients, setShowAllClients] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const t = STRINGS[lang];

  useDocumentHead(
    'IdealIsa | Brand Strategy & Corporate Communication Agency in Angola',
    'IdealIsa is a leading brand strategy, corporate communication, and project management company in Luanda, Angola. Strategy that positions, communication that strengthens, projects that create impact.'
  );

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % HERO_WORDS.en.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const words = HERO_WORDS[lang];
  const heroWord = words[wordIndex];
  const heroLine1Static = lang === 'pt' ? 'Potencie a Sua ' : 'Scale Your ';

  const visibleClients = showAllClients ? [...CLIENTS_INITIAL, ...CLIENTS_MORE] : CLIENTS_INITIAL;
  const seeMoreLabel = showAllClients ? t.seeLess : t.seeMore;

  return (
    <div style={{ background: '#FFFFFF', color: '#1A1A1A', fontFamily: "'Manrope', sans-serif", width: '100%', overflowX: 'hidden' }}>
      <HomeHeader t={t} lang={lang} setLang={setLang} />

      {/* HERO */}
      <section style={{ position: 'relative', padding: '100px 6vw 80px', textAlign: 'center', overflow: 'hidden', background: '#FFFFFF' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${skyline})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2, zIndex: 0 }} />
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'radial-gradient(ellipse 60% 55% at 50% 40%, rgba(255,255,255,0.95) 0%, rgba(255,254,249,0.78) 45%, rgba(255,254,249,0.25) 100%)',
        }} />

        <div style={{ position: 'relative', zIndex: 2, display: 'inline-block' }}>
          <div style={{
            position: 'absolute', left: '-6px', top: '-30px', display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.15)', borderRadius: '100px', padding: '7px 14px',
            fontSize: '12px', fontWeight: 700, color: '#000000', letterSpacing: '0.4px', transform: 'rotate(-4deg)',
          }}>
            STRATEGY-LED
          </div>
          <div style={{
            position: 'absolute', right: '-6px', top: '-30px', display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.15)', borderRadius: '100px', padding: '7px 14px',
            fontSize: '12px', fontWeight: 700, color: '#F0C447', letterSpacing: '0.4px', transform: 'rotate(4deg)',
          }}>
            LUANDA · ANGOLA
          </div>
          <h1 className="font-serif-display" style={{ fontWeight: 700, lineHeight: 1.25, margin: '40px 0 0', maxWidth: '820px' }}>
            <span key={lang + wordIndex} className="animate-word-fade-in" style={{ color: '#000000', fontSize: '65px', display: 'inline' }}>
              {heroLine1Static}{heroWord}
            </span>
            <br />
            <span style={{ color: '#F0C447', fontSize: '65px' }}>with IdealIsa Intelligence</span>
          </h1>
        </div>

        <p style={{ position: 'relative', zIndex: 2, maxWidth: '600px', margin: '26px auto 0', fontSize: '17px', lineHeight: 1.65, color: '#3A3A3A' }}>
          IdealIsa transforms ideas, challenges, and opportunities into practical strategies see our Portfolio to see how we work or contact us to learn more{' '}
        </p>
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '36px', flexWrap: 'wrap' }}>
          <a href="#portfolio" className="cta-primary" style={{
            background: '#F0C447', color: '#1A1A1A', fontWeight: 700, fontSize: '15px', padding: '15px 30px',
            borderRadius: '8px', display: 'inline-block', boxShadow: '0 8px 24px rgba(240,196,71,0.35)',
          }}>
            {t.ctaPrimary}
          </a>
          <a href="https://wa.me/244936499706" className="cta-secondary" style={{
            border: '1.5px solid #3B1F1F', color: '#3B1F1F', fontWeight: 700, fontSize: '15px', padding: '15px 30px',
            borderRadius: '8px', display: 'inline-block', backgroundColor: '#15E34C',
          }}>
            {t.ctaSecondary}
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{ padding: '56px 6vw 70px', border: '2px solid #00000014' }}>
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
          <h2 className="font-serif-display" style={{ fontWeight: 600, fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 12px', color: '#000000' }}>{t.trustHeading}</h2>
          <p style={{ color: '#8C8175', fontSize: '13.5px', margin: 0, letterSpacing: '1.2px', textTransform: 'uppercase', fontWeight: 700 }}>{t.trustSub}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '50px', maxWidth: '1000px', margin: '0 auto' }}>
          {visibleClients.map((c) => (
            <span key={c} className="font-serif-display" style={{ fontSize: '19px', fontWeight: 600, color: '#B7ABA0', letterSpacing: '0.3px' }}>{c}</span>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button onClick={() => setShowAllClients((v) => !v)} style={{
            background: 'none', border: 'none', color: '#3B1F1F', fontWeight: 700, fontSize: '14px', cursor: 'pointer',
            borderBottom: '1.5px solid #F0C447', paddingBottom: '2px',
          }}>
            {seeMoreLabel}
          </button>
        </div>
      </section>

      {/* FOUNDER QUOTE */}
      <section style={{ padding: '90px 6vw', backgroundColor: '#F8FDFF' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '220px 1fr', gap: '50px', alignItems: 'center' }}>
          <div style={{ width: '220px', height: '220px', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(59,31,31,0.15)', flexShrink: 0 }}>
            <img src={founderPhoto} alt="Founder & CEO, IdealIsa" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
          </div>
          <div>
            <p className="font-serif-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(20px,2.6vw,28px)', lineHeight: 1.5, color: '#000000', margin: '0 0 20px' }}>
              &ldquo;{t.founderQuote}&rdquo;
            </p>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#FD0303' }}>{t.founderAttribution}</div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section style={{ padding: '100px 6vw', maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '2px', color: '#F0C447', textTransform: 'uppercase', marginBottom: '16px' }}>{t.navWho}</div>
        <p className="font-serif-display" style={{ fontWeight: 500, fontStyle: 'normal', fontSize: 'clamp(21px,2.8vw,28px)', lineHeight: 1.6, color: '#000000', margin: '0 0 20px' }}>{t.whoText}</p>
        <a href="/who-we-are" style={{ display: 'inline-block', fontWeight: 700, fontSize: '14.5px', color: '#3B1F1F', borderBottom: '1.5px solid #F0C447', paddingBottom: '2px' }}>{t.learnMore} →</a>
      </section>

      {/* WHAT WE DO */}
      <section id="services" style={{ padding: '20px 6vw 110px' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '2px', color: '#F0C447', textTransform: 'uppercase', marginBottom: '14px' }}>{t.navWhat}</div>
          <h2 className="font-serif-display" style={{ fontWeight: 700, fontSize: 'clamp(28px,3.6vw,44px)', margin: 0, color: '#3B1F1F' }}>{t.whatHeading}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto' }}>
          {SERVICES[lang].map((s) => (
            <div key={s.title} style={{ background: '#FFFFFF', border: '1px solid rgba(59,31,31,0.12)', borderRadius: '16px', padding: '36px 30px', boxShadow: '0 4px 20px rgba(59,31,31,0.05)' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: 'rgba(240,196,71,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #F0C447' }} />
              </div>
              <h3 className="font-serif-display" style={{ fontWeight: 600, fontSize: '21px', margin: '0 0 12px', color: '#3B1F1F' }}>{s.title}</h3>
              <p style={{ color: '#5A5148', fontSize: '14.5px', lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <a href="/what-we-do" style={{ display: 'inline-block', fontWeight: 700, fontSize: '14.5px', color: '#3B1F1F', borderBottom: '1.5px solid #F0C447', paddingBottom: '2px' }}>{t.learnMore} →</a>
        </div>
      </section>

      {/* FROM STRATEGY TO IMPLEMENTATION */}
      <section style={{ padding: '90px 6vw', backgroundColor: '#000000' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <div style={labelStyle}>{t.implHeading}</div>
            <h2 className="font-serif-display" style={{ fontWeight: 700, fontSize: 'clamp(26px,3.2vw,38px)', margin: '0 0 16px', color: '#FEFCF8', lineHeight: 1.25 }}>{t.implSub}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '12px' }}>
            {IMPLEMENTATION[lang].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid #FFFFFF40', borderRadius: '10px', padding: '14px 16px', backgroundColor: '#FBBA001A' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F0C447', flexShrink: 0 }} />
                <span style={{ fontSize: '14px', color: '#F3EDE3', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section style={{ padding: '110px 6vw' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '28px' }}>
          <div style={{ borderRadius: '16px', padding: '38px', background: '#F8F2E4', border: '1px solid rgba(59,31,31,0.1)' }}>
            <div style={labelStyle}>{t.missionLabel}</div>
            <p className="font-serif-display" style={{ fontSize: '19px', lineHeight: 1.6, color: '#000000', margin: 0 }}>{t.missionText}</p>
          </div>
          <div style={{ borderRadius: '16px', padding: '38px', background: '#F8F2E4', border: '1px solid rgba(59,31,31,0.1)' }}>
            <div style={labelStyle}>{t.visionLabel}</div>
            <p className="font-serif-display" style={{ fontSize: '19px', lineHeight: 1.6, color: '#000000', margin: 0 }}>{t.visionText}</p>
          </div>
          <div style={{ borderRadius: '16px', padding: '38px', background: '#F8F2E4', border: '1px solid rgba(59,31,31,0.1)' }}>
            <div style={labelStyle}>{t.valuesLabel}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {VALUES[lang].map((v) => (
                <span key={v} style={{ fontSize: '14px', fontWeight: 700, color: '#000000', background: 'rgba(240,196,71,0.25)', borderRadius: '100px', padding: '8px 16px' }}>{v}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section style={{ padding: '20px 6vw 110px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={labelStyle}>{t.whyLabel}</div>
          <h2 className="font-serif-display" style={{ fontWeight: 700, fontSize: 'clamp(28px,3.6vw,42px)', margin: '0 0 22px', color: '#3B1F1F' }}>{t.whyHeading}</h2>
          <p style={{ color: '#5A5148', fontSize: '16px', lineHeight: 1.75, margin: 0 }}>{t.whyText}</p>
        </div>
      </section>

      {/* TRAINING */}
      <section style={{ padding: '90px 6vw', backgroundColor: '#000000' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <div style={labelStyle}>{t.trainingHeading}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {TRAINING[lang].map((item) => (
                <span key={item} style={{ fontSize: '13.5px', fontWeight: 600, color: '#3B1F1F', border: '1px solid rgba(59,31,31,0.2)', borderRadius: '100px', padding: '9px 16px', background: '#FFFFFF' }}>{item}</span>
              ))}
            </div>
          </div>
          <p style={{ color: '#FFFFFF', fontSize: '16px', lineHeight: 1.75, margin: 0, width: '427px', height: '88px' }}>{t.trainingText}</p>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section style={{ padding: '110px 6vw' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <div style={labelStyle}>{t.techHeading}</div>
            <p style={{ color: '#000000', fontSize: '15px', lineHeight: 1.7, margin: 0 }}>{t.techText}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '12px' }}>
            {TECH[lang].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(240,196,71,0.1)', border: '1px solid rgba(240,196,71,0.3)', borderRadius: '10px', padding: '14px 16px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F0C447', flexShrink: 0 }} />
                <span style={{ fontSize: '14px', color: '#3B1F1F', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '20px 6vw 110px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '46px' }}>
          <div style={labelStyle}>FAQ</div>
          <h2 className="font-serif-display" style={{ fontWeight: 700, fontSize: 'clamp(26px,3.2vw,36px)', margin: 0, color: '#3B1F1F' }}>{t.faqHeading}</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {FAQS[lang].map((f, i) => {
            const open = openFaq === i;
            return (
              <div
                key={f.q}
                onClick={() => setOpenFaq((cur) => (cur === i ? null : i))}
                style={{ borderRadius: '14px', padding: '26px 28px', background: open ? '#F0C447' : '#F8F2E4', cursor: 'pointer', transition: 'background 0.2s' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                  <div className="font-serif-display" style={{ fontWeight: 600, fontSize: '18px', color: '#3B1F1F' }}>{f.q}</div>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: '#3B1F1F', flexShrink: 0 }}>{open ? '−' : '+'}</div>
                </div>
                {open && (
                  <div style={{ fontSize: '14.5px', color: '#4A3428', lineHeight: 1.7, marginTop: '14px' }}>{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <FullFooter t={t} />
    </div>
  );
}
