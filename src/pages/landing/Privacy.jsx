import Eyebrow from "./components/Eyebrow";
import Section from "./components/Section";
import { Check } from "lucide-react";

const privacy = [
  {
    title: "مساحة خاصة بك",
    desc: "لكل حساب بياناته الخاصة، ولا تُعرض على غير صاحبها.",
  },
  {
    title: "بدون ربط بنكي",
    desc: "أنت من يسجّل المعاملات، فلا نطلب أرقام حسابات أو بطاقات.",
  },
  {
    title: "نسخة احتياطية بيدك",
    desc: "صدّر بياناتك بصيغة JSON واستوردها وقتما تشاء.",
  },
];

const Privacy = () => (
  <Section id="privacy">
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <Eyebrow>الخصوصية</Eyebrow>
        <h2 className="font-voice text-fg mt-4 text-[2rem] leading-snug">
          مالك شأنك، وبياناتك كذلك
        </h2>
        <p className="text-fg-muted mt-3 max-w-md leading-8">
          مُتابعي مبني على فكرة بسيطة: تسجّل أنت، وتبقى السيطرة لك.
        </p>
      </div>

      <ul className="flex flex-col gap-4">
        {privacy.map((p) => (
          <li
            key={p.title}
            className="bg-card border-line rounded-card flex gap-4 border p-5"
          >
            <span className="bg-money-in-soft text-money-in rounded-control grid h-10 w-10 flex-none place-items-center">
              <Check size={20} />
            </span>
            <div>
              <h3 className="text-fg text-h3">{p.title}</h3>
              <p className="text-fg-muted text-body-s mt-1 leading-7">
                {p.desc}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Privacy;
