import Navbar from "./Navbar";
import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Privacy from "./Privacy";
import Faq from "./Faq"
import FinalCta from "./FinalCta";
import Footer from "./Footer"

const Landing = ({ isAuthed = false }) => (
  <div className="bg-page text-fg-body min-h-screen font-sans">
    <Navbar isAuthed={isAuthed} />
    <Hero isAuthed={isAuthed} />
    <Features />
    <HowItWorks />
    <Privacy />
    <Faq />
    <FinalCta isAuthed={isAuthed} />
    <Footer />
  </div>
);

export default Landing;
