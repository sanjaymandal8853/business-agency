import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {
    question: "How long does a website project take?",
    answer:
      "Most business websites take between 2 and 6 weeks depending on the size and complexity of the project.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We can redesign your existing website while improving its design, performance, responsiveness and user experience.",
  },
  {
    question: "Do you provide SEO?",
    answer:
      "Yes. Our services can include technical SEO, on-page optimization and search-focused content strategy.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes. We offer ongoing maintenance, updates, performance optimization and technical support.",
  },
];

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-slate-950 py-24 text-white lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-indigo-400">
            FAQ
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Frequently asked questions.
          </h2>
        </div>

        <div className="mt-14 space-y-4">
          {questions.map((item, index) => {
            const isOpen = active === index;

            return (
              <div
                key={item.question}
                className="rounded-2xl border border-white/10 bg-white/5"
              >
                <button
                  onClick={() => setActive(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 p-6 text-left"
                >
                  <span className="font-bold">{item.question}</span>

                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 leading-7 text-slate-400">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;