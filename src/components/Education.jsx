import Title from "./Title";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Title>Education</Title>
          <h3 className="mt-8 text-xl font-semibold">
            Bachelor of Science in Informatics and Systems
          </h3>
          <p className="mt-1 text-soft">
            Universidad Nacional Jorge Basadre Grohmann, 2021 – 2025
          </p>
          <p className="mt-1 text-soft">
            Degree awarded in July 2026 and registered with SUNEDU, Peru&apos;s
            higher education authority
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-soft">
            Specialized in software engineering and distributed systems, and
            involved in local research and technology development in southern
            Peru.
          </p>
        </div>
        <img
          src="unjbg.webp"
          alt="Aerial view of the UNJBG campus in Tacna"
          width="512"
          height="276"
          loading="lazy"
          className="w-full max-w-[512px] lg:col-span-5 lg:col-start-8"
        />
      </div>
    </section>
  );
}
