import LinkButton from "./components/LinkButton";
import AppPreview from "./components/AppPreview";
import Eyebrow from "./components/Eyebrow";
import { Check, ArrowLeft } from "lucide-react";

const ROUTES = { login: "/login", signup: "/signup", app: "/" };

const Hero = ({ isAuthed }) => (
  <section className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-14 pb-24 lg:grid-cols-2 lg:pt-24">
    <div>
      <Eyebrow>دفتر حساباتك الحديث</Eyebrow>
      <h1 className="font-voice text-fg mt-5 text-[2.5rem] leading-[1.35] lg:text-[3.5rem]">
        اعرف كم تبقّى لك،
        <br />
        وأين ذهب الباقي.
      </h1>
      <p className="text-fg-muted mt-5 max-w-lg text-[1.125rem] leading-8">
        مُتابعي دفتر هادئ لدخلك ومصروفاتك. سجّل معاملاتك في ثوانٍ، وشاهد شهرك
        المالي كله في نظرة واحدة.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {isAuthed ? (
          <LinkButton to={ROUTES.app} size="lg">
            الذهاب إلى التطبيق <ArrowLeft size={18} />
          </LinkButton>
        ) : (
          <>
            <LinkButton to={ROUTES.signup} size="lg">
              أنشئ حسابك <ArrowLeft size={18} />
            </LinkButton>
            <LinkButton to={ROUTES.login} variant="secondary" size="lg">
              لدي حساب
            </LinkButton>
          </>
        )}
      </div>

      <ul className="text-fg-muted text-body-s mt-7 flex flex-wrap gap-x-6 gap-y-2">
        {["بدون ربط بنكي", "تصدير بياناتك في أي وقت", "مصمم للعربية"].map(
          (t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check size={16} className="text-money-in" /> {t}
            </li>
          ),
        )}
      </ul>
    </div>

    <AppPreview />
  </section>
);

export default Hero;
