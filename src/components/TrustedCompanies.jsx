function TrustedCompanies() {
  const companies = [
    "Vertex",
    "Lumina",
    "Orbit",
    "Nexa",
    "VertexLabs",
    "Cloudly",
  ];

  return (
    <section className="border-b border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-400">
          Trusted by innovative companies
        </p>

        <div className="mt-8 grid grid-cols-2 gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((company) => (
            <div
              key={company}
              className="text-lg font-black tracking-tight text-slate-400"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedCompanies;