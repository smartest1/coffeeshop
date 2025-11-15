import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Features } from "./sections/Features";
import { Menu } from "./sections/Menu";
import { About } from "./sections/About";
import { Testimonials } from "./sections/Testimonials";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export const App = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Menu />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};
