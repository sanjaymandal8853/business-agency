const projects = [
  {
    title: "Fintech Platform",
    category: "Web Development",
    gradient: "from-indigo-500 to-blue-700",
  },
  {
    title: "Creative Commerce",
    category: "Branding & UI/UX",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    title: "SaaS Dashboard",
    category: "Product Design",
    gradient: "from-cyan-500 to-blue-600",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-bold uppercase tracking-widest text-indigo-600">
              Our work
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Selected projects.
            </h2>
          </div>

          <a
            href="#contact"
            className="font-bold text-indigo-600"
          >
            Start your project →
          </a>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title}>
              <div
                className={`aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br ${project.gradient} p-8 transition hover:scale-[1.02]`}
              >
                <div className="flex h-full items-end">
                  <div className="rounded-2xl bg-black/20 p-5 backdrop-blur">
                    <p className="text-sm text-white/70">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-2xl font-black text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;