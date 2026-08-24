import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ArrowUp,
} from "lucide-react";

function Footer() {
  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Pricing", "#pricing"],
    ["Contact", "#contact"],
  ];

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="text-2xl font-black"
            >
              Nova<span className="text-indigo-500">Agency</span>
            </a>

            <p className="mt-5 max-w-md leading-7 text-slate-400">
              We help ambitious businesses build stronger brands, better
              digital experiences and sustainable growth.
            </p>

            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#contact"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-indigo-600"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-5 space-y-3">
              {links.map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  className="block text-slate-400 transition hover:text-white"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact</h3>

            <div className="mt-5 space-y-3 text-slate-400">
              <p>hello@novaagency.com</p>
              <p>+1 234 567 890</p>
              <p>New York, USA</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 Nova Agency. All rights reserved.</p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;