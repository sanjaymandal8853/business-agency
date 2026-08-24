import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$499",
    description: "For small businesses getting started.",
    features: [
      "Landing page",
      "Responsive design",
      "Basic SEO",
      "Contact form",
    ],
  },
  {
    name: "Professional",
    price: "$999",
    description: "For growing businesses ready to scale.",
    features: [
      "Multi-page website",
      "Custom UI/UX",
      "SEO optimization",
      "Performance optimization",
      "Analytics setup",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: "$1,999",
    description: "For established businesses with bigger goals.",
    features: [
      "Complete business website",
      "Advanced features",
      "SEO strategy",
      "Conversion optimization",
      "Priority support",
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-indigo-600">
            Pricing
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Simple plans for every stage.
          </h2>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 ${
                plan.popular
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-xl"
                  : "border-slate-200 bg-white"
              }`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-black">{plan.name}</h3>

              <p
                className={`mt-3 ${
                  plan.popular ? "text-indigo-100" : "text-slate-600"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-8 text-5xl font-black">{plan.price}</div>

              <div className="my-8 h-px bg-current opacity-10" />

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check size={19} className="mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 block rounded-full px-5 py-4 text-center font-bold ${
                  plan.popular
                    ? "bg-white text-indigo-600"
                    : "bg-slate-950 text-white"
                }`}
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;