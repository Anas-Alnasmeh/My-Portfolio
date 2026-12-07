import Reveal from "./Reveal";

export default function Gallery({ array }) {
  return (
    <div className="hackathon__gallery-grid">
      {array.map((image, index) => (
        <Reveal
          key={image.src}
          className="hackathon__gallery-item"
          delay={index * 0.06}
        >
          <figure className="hackathon__gallery-card">
            <div className="hackathon__gallery-frame">
              <img
                className="hackathon__gallery-image"
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="hackathon__gallery-caption">
              <div>
                <strong>{image.title}</strong>
                <span>{image.description}</span>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
