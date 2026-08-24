import { ArrowRight, Play } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 pt-32 text-white"
    >
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 lg:grid-cols-2 lg:px-8 lg:pb-32">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-indigo-300">
            🚀 Digital solutions for ambitious businesses
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            We build brands that{" "}
            <span className="text-indigo-400">move business forward.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            We help companies transform ideas into powerful digital
            experiences, strong brands, and measurable business growth.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-4 font-bold transition hover:bg-indigo-500"
            >
              Start a Project
              <ArrowRight size={18} />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 font-bold transition hover:bg-white/10"
            >
              <Play size={17} />
              View Our Work
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["A", "M", "R", "S"].map((letter) => (
                <div
                  key={letter}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-950 bg-indigo-500 text-sm font-bold"
                >
                  {letter}
                </div>
              ))}
            </div>

            <div>
              <div className="font-bold">500+ Happy Clients</div>
              <div className="text-sm text-slate-400">
                Trusted by growing businesses
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-slate-900">
              <div className="flex h-full flex-col justify-between p-8">
                <div className="flex items-center justify-between">
                  <span className="font-bold">NOVA</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                    Creative Studio
                  </span>
                </div>

                <div>
                  <p className="text-sm text-white/70">Digital Growth</p>
                  <h2 className="mt-2 text-4xl font-black">
                    Think.
                    <br />
                    Create.
                    <br />
                    Grow.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 text-slate-950 shadow-xl">
            <p className="text-xs text-slate-500">Project Growth</p>
            <p className="mt-1 text-3xl font-black">+184%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;