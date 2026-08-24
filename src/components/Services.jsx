import {
  Code2,
  Palette,
  Megaphone,
  Search,
  Smartphone,
  BarChart3,
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: Code2,
      title: "Web Development",
      text: "Fast, scalable and responsive websites built for modern businesses.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      text: "Beautiful interfaces designed around your customers and business goals.",
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      text: "Marketing campaigns that increase visibility, engagement and conversions.",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      text: "Search strategies that help your business get discovered online.",
    },
    {
      icon: Smartphone,
      title: "Mobile Solutions",
      text: "Mobile-first experiences that work beautifully on every device.",
    },
    {
      icon: BarChart3,
      title: "Business Strategy",
      text: "Data-driven strategies designed to help your business grow.",
    },
  ];

  return (
    <section id="services" className="bg-slate-950 py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-bold uppercase tracking-widest text-indigo-400">
            Our services
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Everything you need to build a stronger business.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            From strategy to execution, our team provides complete digital
            solutions.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 text-xl font-bold">{service.title}</h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {service.text}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-block text-sm font-bold text-indigo-400"
                >
                  Learn more →
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;