import Eyebrow from "./components/Eyebrow";
import Section from "./components/Section";

import {
  Wallet,
  Tag,
  Zap,
  CalendarDays,
  ChartColumn,
  Download,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "رصيد الشهر في نظرة",
    desc: "مؤشر واحد يوضح كم صرفت وكم تبقّى من دخل شهرك المالي.",
    tint: "bg-cat-sky/14 text-cat-sky",
  },
  {
    icon: Tag,
    title: "تصنيفات بألوانك",
    desc: "أنشئ تصنيفاتك واختر لكل منها لونًا وأيقونة، وشاهد أين يذهب مالك.",
    tint: "bg-cat-clay/14 text-cat-clay",
  },
  {
    icon: Zap,
    title: "إدخال سريع",
    desc: "نموذج يبدأ بالمبلغ وينتهي بنقرة، فلا يستغرق التسجيل أكثر من ثوانٍ.",
    tint: "bg-cat-ochre/14 text-cat-ochre",
  },
  {
    icon: CalendarDays,
    title: "شهر مالي يناسبك",
    desc: "ابدأ شهرك يوم وصول الراتب، لا أول الشهر الميلادي.",
    tint: "bg-cat-teal/14 text-cat-teal",
  },
  {
    icon: ChartColumn,
    title: "تقارير واضحة",
    desc: "قارن شهورك وراقب اتجاه دخلك ومصروفاتك بمخططات بسيطة.",
    tint: "bg-cat-amethyst/14 text-cat-amethyst",
  },
  {
    icon: Download,
    title: "نسخة احتياطية بيدك",
    desc: "صدّر بياناتك واستوردها وقتما تشاء.",
    tint: "bg-cat-rose/14 text-cat-rose",
  },
];

const Features = () => (
  <Section id="features">
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>المميزات</Eyebrow>
      <h2 className="font-voice text-fg mt-4 text-[2rem] leading-snug">
        كل ما تحتاجه، بلا ازدحام
      </h2>
      <p className="text-fg-muted mt-3">
        أدوات قليلة تؤدي المطلوب بوضوح، وتترك الأرقام هي البطل.
      </p>
    </div>

    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <article
          key={f.title}
          className="bg-card border-line rounded-card hover:border-line-strong hover:shadow-1 border p-6 transition-all"
        >
          <span
            className={`rounded-control grid h-11 w-11 place-items-center ${f.tint}`}
          >
            <f.icon size={22} strokeWidth={1.75} />
          </span>
          <h3 className="text-fg text-h3 mt-4">{f.title}</h3>
          <p className="text-fg-muted text-body-s mt-1.5 leading-7">{f.desc}</p>
        </article>
      ))}
    </div>
  </Section>
);

export default Features;
