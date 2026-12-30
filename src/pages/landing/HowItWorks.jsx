import { useState } from "react";

const steps = [
  {
    title: "أنشئ حسابك",
    desc: "بريدك وكلمة مرور، وفي أقل من دقيقة تكون داخل التطبيق.",
  },
  {
    title: "اضبط شهرك",
    desc: "اختر عملتك واليوم الذي يبدأ فيه شهرك المالي، وأضف تصنيفاتك.",
  },
  {
    title: "سجّل أول معاملة",
    desc: "اضغط «معاملة جديدة»، اكتب المبلغ واختر التصنيف، وشاهد رصيدك يتحدث.",
  },
];

const HowItWorks = () => {
  const [step, setStep] = useState(0);
  return (
    <section id="how" className="bg-inverse text-on-inverse scroll-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-voice text-[2rem] leading-snug">
            ثلاث خطوات وتبدأ
          </h2>
          <p className="text-on-inverse/70 mt-3">
            اضغط على أي خطوة لتعرف ما الذي ينتظرك.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {steps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setStep(i)}
                className={`rounded-card flex items-center gap-4 border p-4 text-start transition-colors ${
                  step === i
                    ? "border-saffron bg-on-inverse/10"
                    : "border-on-inverse/15 hover:bg-on-inverse/5"
                }`}
              >
                <span
                  className={`grid h-9 w-9 flex-none place-items-center rounded-full font-semibold ${
                    step === i ? "bg-saffron text-inverse" : "bg-on-inverse/15"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="font-semibold">{s.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-on-inverse/5 border-on-inverse/15 rounded-sheet min-h-56 border p-8">
          <span
            dir="ltr"
            className="text-saffron text-[4rem] leading-none font-semibold"
          >
            0{step + 1}
          </span>
          <h3 className="mt-4 text-[1.5rem] font-semibold">
            {steps[step].title}
          </h3>
          <p className="text-on-inverse/75 mt-2 leading-8">
            {steps[step].desc}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks