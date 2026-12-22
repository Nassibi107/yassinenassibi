import { hero } from '../data';
import { Actions } from '../components/Actions';
import { Lines } from '../components/Lines';
import { Sketch } from '../components/Sketch';

export function Hero() {
  return (
    <section id="top" className="section">
      <div className="hero">
        <div className="hero__text">
          <h1 className="chalk-title hero__name">{hero.name}</h1>
          <Sketch svg={hero.underline} className="hero__underline" />
          <p className="hero__intro">{hero.intro}</p>
          <Actions />
        </div>
        <div className="hero__side">
          <div className="hero__note">
            <p>
              <Lines lines={hero.note} />
            </p>
            <Sketch svg={hero.arrow} className="hero__arrow" />
          </div>
          <img
            className="hero__portrait"
            src={hero.portrait.src}
            width={hero.portrait.width}
            height={hero.portrait.height}
            alt={hero.portrait.alt}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
