import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-bold uppercase tracking-widest text-indigo-600">
            Contact us
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Let's discuss your next project.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Have an idea, a project or a business challenge? Send us a
            message and our team will get back to you.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex gap-4">
              <Mail className="text-indigo-600" />
              <div>
                <p className="font-bold">Email</p>
                <p className="text-slate-600">hello@novaagency.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="text-indigo-600" />
              <div>
                <p className="font-bold">Phone</p>
                <p className="text-slate-600">+1 234 567 890</p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="text-indigo-600" />
              <div>
                <p className="font-bold">Office</p>
                <p className="text-slate-600">
                  123 Business Street, New York
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl bg-white p-7 shadow-xl sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Your name"
              className="rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-indigo-500"
            />

            <input
              type="email"
              placeholder="Email address"
              className="rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-indigo-500"
            />
          </div>

          <input
            type="text"
            placeholder="Company"
            className="mt-5 w-full rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-indigo-500"
          />

          <select className="mt-5 w-full rounded-xl border border-slate-200 bg-white px-5 py-4 outline-none focus:border-indigo-500">
            <option>Select a service</option>
            <option>Web Development</option>
            <option>UI/UX Design</option>
            <option>Digital Marketing</option>
            <option>SEO</option>
            <option>Business Strategy</option>
          </select>

          <textarea
            rows="5"
            placeholder="Tell us about your project..."
            className="mt-5 w-full resize-none rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-indigo-500"
          />

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-indigo-600"
          >
            Send Message
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;