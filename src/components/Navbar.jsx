import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Pricing", "#pricing"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="#home"
          className="text-2xl font-black tracking-tight text-slate-950"
        >
          Nova<span className="text-indigo-600">Agency</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
            >
              {name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 md:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-slate-900 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map(([name, href]) => (
              <a
                key={name}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-slate-100"
              >
                {name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-slate-950 px-5 py-3 text-center font-semibold text-white"
            >
              Let's Talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;