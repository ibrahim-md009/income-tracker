import Brand from "../../components/Brand";

const links = [
  { href: "#features", label: "المميزات" },
  { href: "#how", label: "كيف يعمل" },
  { href: "#privacy", label: "الخصوصية" },
  { href: "#faq", label: "الأسئلة" },
];

const Footer = () => (
  <footer className="border-line border-t">
    <div className="text-fg-muted text-body-s mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
      <Brand />
      <nav className="flex gap-6">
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
      <span>© {new Date().getFullYear()} مُتابعي</span>
    </div>
  </footer>
);

export default Footer;
