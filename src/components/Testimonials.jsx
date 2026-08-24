function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, Lumina",
      text: "Nova transformed our online presence. The new website looks incredible and our leads have increased significantly.",
    },
    {
      name: "Michael Brown",
      role: "Founder, Vertex",
      text: "Professional, creative and extremely easy to work with. They understood our business from day one.",
    },
    {
      name: "Emma Davis",
      role: "Marketing Director",
      text: "The team delivered exactly what we needed. Their attention to detail and communication were excellent.",
    },
  ];

  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-indigo-600">
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Loved by our clients.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200 bg-white p-8"
            >
              <div className="text-xl tracking-widest text-indigo-600">
                ★★★★★
              </div>

              <p className="mt-6 leading-8 text-slate-600">
                "{item.text}"
              </p>

              <div className="mt-8">
                <p className="font-bold">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;