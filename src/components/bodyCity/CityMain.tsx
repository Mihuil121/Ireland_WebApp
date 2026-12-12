import Image from 'next/image';
import style from './city.module.scss';
import { Robot } from '../font/fonts';
import ScrollAnimated from '../ScrollAnimated';
import Backdrop from '../Backdrop';
import { cities, threeDayRoute } from './cities';

const CityMain: React.FC = () => {
  return (
    <>
      <Backdrop />
      <section className={`${style.page} ${Robot.className}`}>
        <header className={style.head}>
          <p className={style.eyebrow}>Cities</p>
          <h1>Four Cities, Four Moods</h1>
          <p className={style.lead}>
            Ireland has one big capital and a ring of smaller cities. Each one is
            easy to walk, and each one feels different. Below the cards you will
            find a simple three-day route that joins three of them.
          </p>
        </header>

        <ScrollAnimated id="city-grid">
          <div className={style.grid}>
            {cities.map((city) => (
              <article className={style.card} key={city.name}>
                <div className={style.media}>
                  <Image
                    src={city.image}
                    alt={`${city.name}, Ireland`}
                    fill
                    sizes="(max-width: 760px) 92vw, 46vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={style.body}>
                  <span className={style.county}>{city.county}</span>
                  <h2>{city.name}</h2>
                  <p className={style.tagline}>{city.tagline}</p>
                  <p className={style.text}>{city.text}</p>
                  <ul className={style.tags}>
                    {city.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <dl className={style.facts}>
                    {city.facts.map((fact) => (
                      <div className={style.fact} key={fact.label}>
                        <dt>{fact.value}</dt>
                        <dd>{fact.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </ScrollAnimated>

        <div className={style.route}>
          <h2>Three days in Ireland</h2>
          <p className={style.routeLead}>
            A short plan for a first visit. It uses trains only, so you do not
            need a car.
          </p>
          <ol className={style.routeList}>
            {threeDayRoute.map((day) => (
              <li className={style.routeDay} key={day.day}>
                <span className={style.routeLabel}>{day.day}</span>
                <h3>{day.title}</h3>
                <p>{day.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
};

export default CityMain;
