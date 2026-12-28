import { useEffect, useRef } from 'react';
import './Certifications.css';

const CERTIFICATES = [
  { id: 'nptel-privacy-security', name: 'Privacy & Security in Online Social Media', issuer: 'NPTEL · IIT Hyderabad', date: 'Jan–Apr 2025', verify: '' },
  { id: 'freecodecamp-responsive-web', name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: 'November 2023', verify: 'https://www.freecodecamp.org/certification/12309755/responsive-web-design' },
  { id: 'udemy-generative-ai', name: 'Master Generative AI & Generative AI Tools', issuer: 'Udemy', date: 'August 2025', verify: 'https://ude.my/UC-0d1e0d9b-ae18-46d6-865d-b477fd237f57' },
];

export function Certifications() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { threshold: 0.15 });
    root.current?.querySelectorAll('.cert').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  return (
    <section id="certifications" className="certs" ref={root}>
      <h2>Certifications</h2>
      <p>Open a certificate to see the original document.</p>
      <div className="cert-grid">
        {CERTIFICATES.map((c, i) => (
          <article key={c.id} className="cert" style={{ transitionDelay: `${i * 120}ms` }}>
            <img src={`/certificates/${c.id}.jpg`} alt="" loading="lazy" />
            <h3>{c.name}</h3>
            <span>{c.issuer} · {c.date}</span>
            <div>
              <a className="cert-open" href={`/certificates/${c.id}.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${c.name}`}>View certificate</a>
              {c.verify && <a className="cert-verify" href={c.verify} target="_blank" rel="noopener noreferrer">Verify credential</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
