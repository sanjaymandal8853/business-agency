import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-indigo-600 px-8 py-16 text-center text-white sm:px-12 lg:py-20">
        <p className="font-bold uppercase tracking-widest text-indigo-200">
          Ready to grow?
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black sm:text-5xl lg:text-6xl">
          Let's turn your next big idea into reality.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
          Tell us about your project and let's create something amazing
          together.
        </p>

        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-indigo-600 transition hover:bg-slate-100"
        >
          Start a Conversation
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default CTA;