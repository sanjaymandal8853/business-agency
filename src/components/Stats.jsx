function Stats() {
  const stats = [
    ["500+", "Projects Delivered"],
    ["98%", "Client Satisfaction"],
    ["12+", "Years Experience"],
    ["30+", "Industry Awards"],
  ];

  return (
    <section className="bg-indigo-600 py-20 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map(([number, label]) => (
          <div key={label} className="text-center">
            <div className="text-4xl font-black sm:text-5xl">{number}</div>
            <div className="mt-2 text-sm text-indigo-100">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;