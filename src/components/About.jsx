import { ArrowUpRight, CheckCircle2 } from "lucide-react";

function About() {
  const points = [
    "Strategy-driven digital solutions",
    "Experienced creative professionals",
    "Transparent communication",
    "Long-term business partnerships",
  ];

  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-bold uppercase tracking-widest text-indigo-600">
            About us
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            We combine creativity, technology and strategy.
          </h2>
        </div>

        <div>
          <p className="text-lg leading-8 text-slate-600">
            Nova Agency partners with businesses that want to build stronger
            brands and better digital experiences. Our team combines strategy,
            design and development to create solutions that deliver real
            results.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point} className="flex gap-3">
                <CheckCircle2
                  className="mt-1 shrink-0 text-indigo-600"
                  size={20}
                />
                <span className="font-medium text-slate-700">{point}</span>
              </div>
            ))}
          </div>

          <a
            href="#services"
            className="mt-8 inline-flex items-center gap-2 font-bold text-indigo-600"
          >
            Explore our services
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;