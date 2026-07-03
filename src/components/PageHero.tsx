import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}

export default function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative pt-40 pb-20 sm:pt-48 sm:pb-28 overflow-hidden">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night-950 via-night-950/85 to-night-950" />
        </>
      )}
      <div className="container-px relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h1 mt-4 max-w-3xl">{title}</h1>
          <p className="lead mt-6 max-w-2xl">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
