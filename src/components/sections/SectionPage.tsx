import Image from 'next/image';
import style from './section.module.scss';
import { Robot } from '../font/fonts';
import ScrollAnimated from '../ScrollAnimated';
import Backdrop from '../Backdrop';
import { icons } from '../icons';
import { sections, type ContentSectionId } from './sections';

interface SectionPageProps {
  id: string;
}

const SectionPage: React.FC<SectionPageProps> = ({ id }) => {
  const data = sections[id as ContentSectionId];
  if (!data) return null;

  return (
    <>
      <Backdrop />
      <section className={`${style.page} ${Robot.className}`}>
        <div className={style.hero}>
          <Image
            src={data.image}
            alt={data.title}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
          <span className={style.heroShade} aria-hidden="true" />
          <div className={style.heroText}>
            <p className={style.eyebrow}>{data.eyebrow}</p>
            <h1>{data.title}</h1>
            <p className={style.lead}>{data.lead}</p>
          </div>
        </div>

        <div className={style.facts}>
          {data.facts.map((fact) => (
            <div className={style.fact} key={fact.label}>
              <span className={style.factValue}>{fact.value}</span>
              <span className={style.factLabel}>{fact.label}</span>
            </div>
          ))}
        </div>

        <div className={style.intro}>
          {data.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        {data.steps && (
          <div className={style.block}>
            <h2 className={style.blockTitle}>{data.stepsTitle}</h2>
            <ol className={style.steps}>
              {data.steps.map((step) => (
                <li className={style.step} key={step.title}>
                  <span className={style.stepLabel}>{step.label}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className={style.block}>
          <h2 className={style.blockTitle}>{data.cardsTitle}</h2>
          <ScrollAnimated id={`${id}-cards`}>
            <div className={style.grid}>
              {data.cards.map((card) => {
                const Icon = icons[card.icon] ?? icons.leaf;
                return (
                  <article className={style.card} key={card.title}>
                    <span className={style.icon} aria-hidden="true">
                      <Icon size={24} strokeWidth={1.7} />
                    </span>
                    {card.meta && <span className={style.meta}>{card.meta}</span>}
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                );
              })}
            </div>
          </ScrollAnimated>
        </div>

        <blockquote className={style.quote}>
          <p>{data.quote.text}</p>
          <cite>{data.quote.author}</cite>
        </blockquote>

        <div className={style.block}>
          <h2 className={style.blockTitle}>{data.notesTitle}</h2>
          <ul className={style.notes}>
            {data.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default SectionPage;
