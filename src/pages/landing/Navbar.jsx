import Brand from "../../components/Brand";
import LinkButton from "./components/LinkButton";

const links = [
  { href: "#features", label: "المميزات" },
  { href: "#how", label: "كيف يعمل" },
  { href: "#privacy", label: "الخصوصية" },
  { href: "#faq", label: "الأسئلة" },
];

const ROUTES = { login: "/login", signup: "/signup", app: "/" };

const Navbar = ({ isAuthed }) => (
  <header className="bg-page/85 border-line sticky top-0 z-30 border-b backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
      <Brand />
      <nav className="text-body-s text-fg-body hidden items-center gap-7 md:flex">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hover:text-action transition-colors"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        {isAuthed ? (
          <LinkButton to={ROUTES.app}>الذهاب إلى التطبيق</LinkButton>
        ) : (
          <>
            <LinkButton
              to={ROUTES.login}
              variant="ghost"
              className="hidden sm:inline-flex"
            >
              تسجيل الدخول
            </LinkButton>
            <LinkButton to={ROUTES.signup}>إنشاء حساب</LinkButton>
          </>
        )}
      </div>
    </div>
  </header>
);
export default Navbar;
