import { BrowserRouter } from "react-router-dom";
import "./App.css";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Product from "./components/Product";
import Testimonial from "./components/Testimonial";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { products } from "./data/data";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar navLinks={navLinks} />
        <Hero />
        <Features />
        <Product products={products} />
        <About />
        <Testimonial />
        <CTA />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
export default App;
