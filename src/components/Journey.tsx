import { useState } from 'react';
import { ArrowUpRight, Check, MapPin } from 'lucide-react';
import TechnologyIcon from './TechnologyIcon';
import type { Content, Education } from '../types';

type CvKind = 'education' | 'experience' | 'achievement' | 'organization';

const itemsOf = (content: Content, kind: CvKind) =>
  content.education.filter((item) => (item.kind ?? 'education') === kind);

export function SectionDivider({ index, label }: { index: string; label: string }) {
  return (
    <div className="section-divider container" data-reveal>
      <span className="section-divider-index">{index}</span>
      <h2 className="section-divider-label">{label}</h2>
    </div>
  );
}

function CvItem({ item, photo = false }: { item: Education; photo?: boolean }) {
  return (
    <article className="cv-item" data-reveal>
      {photo && item.logo ? (
        <img
          className="cv-photo"
          src={item.logo}
          alt={item.school}
          width="1100"
          height="760"
          loading="lazy"
        />
      ) : null}
      {!photo && item.logo ? (
        <img className="cv-logo" src={item.logo} alt={`Logo ${item.school}`} width="56" height="56" loading="lazy" />
      ) : null}
      {item.period && <span className="cv-period">{item.period}</span>}
      <h3>{item.school}</h3>
      {item.degree && <span className="cv-degree">{item.degree}</span>}
      {item.description && <p>{item.description}</p>}
      {item.location && (
        <span className="cv-location">
          <MapPin size={11} />
          {item.location}
        </span>
      )}
    </article>
  );
}

export function AchievementSection({ content }: { content: Content }) {
  const items = itemsOf(content, 'achievement');
  if (!items.length) return null;
  return (
    <section className="cv-section section" id="achievements">
      <SectionDivider index="01" label="Pencapaian" />
      <div className="container cv-grid">
        {items.map((item) => (
          <CvItem key={item.id} item={item} photo />
        ))}
      </div>
    </section>
  );
}

export function EducationExperienceSection({ content }: { content: Content }) {
  const education = itemsOf(content, 'education');
  const experience = itemsOf(content, 'experience');
  const organization = itemsOf(content, 'organization');
  if (!education.length && !experience.length && !organization.length) return null;
  return (
    <section className="cv-section section" id="education">
      <SectionDivider index="03" label="Pendidikan, Pengalaman & Organisasi" />
      <div className="container cv-split">
        <div className="cv-column">
          <h3 className="cv-column-title">Pendidikan</h3>
          {education.map((item) => (
            <CvItem key={item.id} item={item} />
          ))}
        </div>
        <div className="cv-column">
          <h3 className="cv-column-title">Pengalaman Kerja</h3>
          {experience.map((item) => (
            <CvItem key={item.id} item={item} />
          ))}
        </div>
        <div className="cv-column">
          <h3 className="cv-column-title">Organisasi</h3>
          {organization.map((item) => (
            <CvItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FrameworksSection({ content }: { content: Content }) {
  const [selected, setSelected] = useState(content.frameworks[0]?.id || '');
  const active = content.frameworks.find((item) => item.id === selected) || content.frameworks[0];
  if (!active) return null;
  return (
    <section className="frameworks-section section" id="frameworks">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="eyebrow">
            <span className="section-index">02.1 /</span>
            {content.copy.frameworksEyebrow}
          </span>
          <h2>{content.pages.frameworksTitle}</h2>
          <p>{content.pages.frameworksDescription}</p>
        </div>
        <div className="frameworks-grid" role="group" aria-label="Framework dan teknologi">
          {content.frameworks.map((item) => (
            <button
              className={`framework-item ${item.id === active.id ? 'active' : ''}`}
              key={item.id}
              type="button"
              aria-pressed={item.id === active.id}
              onClick={() => setSelected(item.id)}
              data-reveal
            >
              <TechnologyIcon symbol={item.symbol} logo={item.logo} name={item.name} />
              <span>
                <strong>{item.name}</strong>
                <small>{item.category}</small>
              </span>
              {item.id === active.id ? <Check size={16} /> : <ArrowUpRight size={16} />}
            </button>
          ))}
        </div>
        <div className="framework-detail" aria-live="polite">
          <span className="framework-detail-label">{active.name}</span>
          <p key={active.id}>{active.description}</p>
          <span className="framework-detail-index">
            {String(content.frameworks.indexOf(active) + 1).padStart(2, '0')} /{' '}
            {String(content.frameworks.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
