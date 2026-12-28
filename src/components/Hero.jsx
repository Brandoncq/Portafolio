import Icon from "./Icon";
import { EMAIL } from "../data/links";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[max(940px,100svh)] overflow-hidden bg-[#1b4684] text-white sm:min-h-[max(1080px,130vw)] lg:min-h-[max(640px,100svh)]"
    >
      <picture>
        <source media="(min-width: 1024px)" srcSet="hero.webp" />
        <source media="(min-width: 640px)" srcSet="hero-tablet.webp" />
        <img
          src="hero-mobile.webp"
          alt="Terracotta architecture with stepped walls, a slender arch and a fountain reflected in calm water"
          className="hero-image absolute inset-0 h-full w-full object-cover object-bottom lg:object-[80%_100%] xl:object-right-bottom"
        />
      </picture>

      <div className="hero-text container-page relative pt-28 lg:pt-[clamp(104px,18svh,200px)]">
        <div className="enter max-w-lg lg:max-w-md xl:max-w-lg">
          <h1
            translate="no"
            className="text-[44px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-6xl"
          >
            Davis Brandon Ccoica
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">
            Full stack developer in Tacna, Peru. I build the systems businesses
            run on, from the backend to the web and mobile apps, with real-time
            data and maps.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="btn bg-white text-ink hover:bg-raised focus-visible:outline-white"
            >
              See my projects
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="btn border border-white/40 bg-[#1b4684] text-white hover:bg-[#25569c] focus-visible:outline-white"
            >
              <Icon name="mail" />
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
