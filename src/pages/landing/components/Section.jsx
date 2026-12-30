const Section = ({ id, className = "", children }) => (
  <section
    id={id}
    className={`mx-auto max-w-6xl scroll-mt-20 px-5 py-20 ${className}`}
  >
    {children}
  </section>
);

export default Section