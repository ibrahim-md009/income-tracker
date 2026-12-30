import { useState } from "react";
import { Check } from "lucide-react";

const demo = {
  out: [
    {
      name: "سوبرماركت",
      cat: "طعام",
      amount: "−620",
      dot: "bg-cat-clay",
      tint: "bg-cat-clay/14",
    },
    {
      name: "فاتورة الكهرباء",
      cat: "فواتير",
      amount: "−420",
      dot: "bg-cat-sky",
      tint: "bg-cat-sky/14",
    },
    {
      name: "مترو وأوبر",
      cat: "مواصلات",
      amount: "−85",
      dot: "bg-cat-olive",
      tint: "bg-cat-olive/14",
    },
  ],
  in: [
    {
      name: "راتب أكتوبر",
      cat: "راتب",
      amount: "+11,000",
      dot: "bg-cat-teal",
      tint: "bg-cat-teal/14",
    },
    {
      name: "مشروع تصميم",
      cat: "عمل حر",
      amount: "+3,500",
      dot: "bg-cat-amethyst",
      tint: "bg-cat-amethyst/14",
    },
  ],
};

const AppPreview = () => {
  const [kind, setKind] = useState("out");
  const [picked, setPicked] = useState(0);
  const rows = demo[kind];

  const switchKind = (k) => {
    setKind(k);
    setPicked(0);
  };

  return (
    <div className="relative">
      <div className="bg-card border-line rounded-sheet shadow-2 border p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-fg text-body-s font-semibold">أكتوبر 2026</span>
          <span className="bg-saffron h-1.5 w-1.5 rounded-full" />
        </div>

        {/* كارت الرصيد */}
        <div className="bg-inverse text-on-inverse rounded-card p-5">
          <span className="text-on-inverse/75 text-caption">
            المتبقي من دخل الشهر
          </span>
          <div className="mt-1 mb-4 flex items-baseline gap-2">
            <span
              dir="ltr"
              className="text-[2.5rem] leading-none font-semibold tabular-nums"
            >
              5,470
            </span>
            <span className="text-on-inverse/70 text-body-s">ج.م</span>
          </div>
          <div className="bg-on-inverse/15 relative h-3 rounded-full">
            <div className="bg-nila-300 h-full w-[62%] rounded-full" />
            <span className="bg-saffron absolute inset-s-61 -top-1 h-5 w-0.5" />
          </div>
          <p className="text-on-inverse/70 text-caption mt-2.5">
            صرفت <span dir="ltr">9,030</span> من <span dir="ltr">14,500</span>
          </p>
        </div>

        {/* بلاطتا الدخل والمصروف */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="border-line rounded-card border p-3.5">
            <span className="text-fg-muted text-caption">الدخل</span>
            <div
              dir="ltr"
              className="text-money-in text-start text-[1.25rem] font-bold tabular-nums"
            >
              14,500
            </div>
          </div>
          <div className="border-line rounded-card border p-3.5">
            <span className="text-fg-muted text-caption">المصروفات</span>
            <div
              dir="ltr"
              className="text-money-out text-start text-[1.25rem] font-bold tabular-nums"
            >
              9,030
            </div>
          </div>
        </div>

        {/* تبديل نوع المعاملات (منطق خفيف للعرض فقط) */}
        <div className="bg-page rounded-control mt-4 flex p-1">
          {[
            ["out", "مصروف"],
            ["in", "دخل"],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => switchKind(k)}
              className={`text-body-s flex-1 rounded-lg py-1.5 transition-colors ${
                kind === k
                  ? "bg-card text-fg shadow-1 font-semibold"
                  : "text-fg-muted"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <ul className="mt-2 flex flex-col">
          {rows.map((r, i) => (
            <li key={r.name}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                className={`rounded-control flex w-full items-center gap-3 px-3 py-2.5 text-start transition-colors ${
                  picked === i ? "bg-action-soft" : "hover:bg-page"
                }`}
              >
                <span
                  className={`rounded-control grid h-9 w-9 place-items-center ${r.tint}`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${r.dot}`} />
                </span>
                <span className="flex-1">
                  <span className="text-fg text-body-s block font-medium">
                    {r.name}
                  </span>
                  <span className="text-fg-muted text-caption">{r.cat}</span>
                </span>
                <span
                  dir="ltr"
                  className={`text-body-s font-semibold tabular-nums ${
                    kind === "out" ? "text-money-out" : "text-money-in"
                  }`}
                >
                  {r.amount}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Toast عائم للزينة */}
      <div className="bg-inverse text-on-inverse rounded-control text-body-s shadow-2 absolute inset-s-8 -bottom-5 hidden items-center gap-2 px-4 py-3 sm:flex">
        <Check size={16} className="text-saffron" />
        تمت إضافة <span dir="ltr">620</span> ج.م — طعام
      </div>
    </div>
  );
};

export default AppPreview;
