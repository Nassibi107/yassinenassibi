import { contact, cv, links, newTabHint } from '../data';
import { Actions } from '../components/Actions';
import { Sketch } from '../components/Sketch';

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="contact">
        <div className="contact__main">
          <h2 className="chalk-title chalk-title--steep tone-yellow">{contact.title}</h2>
          <p className="contact__text">{contact.text}</p>
          <Actions />
          <p className="contact__details">
            <a className="contact__email" href={links.email}>
              {contact.email}
            </a>
            <br />
            {contact.location}
          </p>
          {cv.url && (
            <p className="contact__cv">
              <a href={cv.url} download>
                {cv.label}
              </a>
            </p>
          )}
        </div>
        <div className="contact__side">
          <div className="qr-pair">
            {contact.qr.map((qr) => (
              <a key={qr.href} className={`qr tone-${qr.tone}`} href={qr.href} target="_blank" rel="noopener">
                <span className="qr__label">{qr.label}</span>
                <Sketch svg={qr.sketch} draw={false} />
                <span className="visually-hidden">{newTabHint}</span>
              </a>
            ))}
          </div>
          <p className="contact__scan">{contact.scanNote}</p>
        </div>
      </div>
      <Sketch svg={contact.chalkSticks} className="chalk-sticks" />
    </section>
  );
}
