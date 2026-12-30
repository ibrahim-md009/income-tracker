import { useState } from "react";
import Eyebrow from "./components/Eyebrow";
import Section from "./components/Section";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "هل أحتاج إلى ربط حسابي البنكي؟",
    a: "لا. تُسجّل معاملاتك بنفسك، ولا يطلب مُتابعي أي بيانات بنكية.",
  },
  {
    q: "ما هو الشهر المالي؟",
    a: "هو الشهر الذي تحدد أنت يوم بدايته، مثل يوم وصول الراتب. تُحسب كل أرقام الصفحة الرئيسية على أساسه.",
  },
  {
    q: "هل يمكنني تصدير بياناتي؟",
    a: "نعم، من الإعدادات ← النسخ الاحتياطي يمكنك تصدير ملف JSON واستيراده لاحقًا.",
  },
  {
    q: "هل أستطيع تعديل التصنيفات؟",
    a: "بالطبع. أضف تصنيفاتك الخاصة، وغيّر ألوانها وأسماءها في أي وقت.",
  },
];

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" className="max-w-3xl">
      <div className="text-center">
        <Eyebrow>الأسئلة</Eyebrow>
        <h2 className="font-voice text-fg mt-4 text-[2rem] leading-snug">
          أسئلة شائعة
        </h2>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="bg-card border-line rounded-card border">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-start"
              >
                <span className="text-fg font-semibold">{f.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-fg-muted flex-none transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-200 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <p className="text-fg-muted text-body-s overflow-hidden px-5 leading-7">
                  <span className="block pb-5">{f.a}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Faq;
