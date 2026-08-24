import {
  ShieldCheck,
  Zap,
  Users,
  Target,
} from "lucide-react";

function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: "Reliable Quality",
      text: "We maintain high standards from the first idea to final delivery.",
    },
    {
      icon: Zap,
      title: "Fast Execution",
      text: "Efficient processes help us deliver projects without unnecessary delays.",
    },
    {
      icon: Users,
      title: "Expert Team",
      text: "Work with experienced designers, developers and strategists.",
    },
    {
      icon: Target,
      title: "Result Focused",
      text: "Every decision is made around measurable business outcomes.",
    },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-indigo-600">
            Why choose us
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            A better way to grow your business.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="rounded-3xl border border-slate-200 p-7"
              >
                <Icon className="text-indigo-600" size={30} />

                <h3 className="mt-6 text-xl font-bold">{reason.title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {reason.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;