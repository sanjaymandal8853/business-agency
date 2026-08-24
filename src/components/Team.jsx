const team = [
  {
    name: "Alex Morgan",
    role: "Creative Director",
    initials: "AM",
  },
  {
    name: "Sophie Wilson",
    role: "Lead Designer",
    initials: "SW",
  },
  {
    name: "Daniel Carter",
    role: "Senior Developer",
    initials: "DC",
  },
  {
    name: "Olivia Smith",
    role: "Marketing Strategist",
    initials: "OS",
  },
];

function Team() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-bold uppercase tracking-widest text-indigo-600">
            Our team
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Meet the people behind the work.
          </h2>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <div key={person.name}>
              <div className="flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-100 to-slate-200 text-5xl font-black text-indigo-600">
                {person.initials}
              </div>

              <h3 className="mt-5 text-xl font-bold">{person.name}</h3>
              <p className="mt-1 text-slate-500">{person.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;