import LinkButton from "./components/LinkButton";
const ROUTES = { login: "/login", signup: "/signup", app: "/" };

const FinalCta = ({ isAuthed }) => (
  <section className="mx-auto max-w-6xl px-5 pb-20">
    <div className="bg-card border-line rounded-sheet border px-6 py-14 text-center">
      <h2 className="font-voice text-fg text-[2.25rem] leading-snug">
        ابدأ دفترك اليوم<span className="text-saffron">.</span>
      </h2>
      <p className="text-fg-muted mx-auto mt-3 max-w-md">
        دقيقة واحدة تكفي لتبدأ، وشهرك المالي أوضح من أي وقت مضى.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {isAuthed ? (
          <LinkButton to={ROUTES.app} size="lg">
            الذهاب إلى التطبيق
          </LinkButton>
        ) : (
          <>
            <LinkButton to={ROUTES.signup} size="lg">
              أنشئ حسابك
            </LinkButton>
            <LinkButton to={ROUTES.login} variant="secondary" size="lg">
              تسجيل الدخول
            </LinkButton>
          </>
        )}
      </div>
    </div>
  </section>
);

export default FinalCta;
