import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Productions from "./pages/Productions";
import Services from "./pages/Services";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

function PageFrame({ children }) {
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>{children}</motion.main>;
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageFrame><Home /></PageFrame>} />
          <Route path="/about" element={<PageFrame><About /></PageFrame>} />
          <Route path="/productions" element={<PageFrame><Productions /></PageFrame>} />
          <Route path="/services" element={<PageFrame><Services /></PageFrame>} />
          <Route path="/careers" element={<PageFrame><Careers /></PageFrame>} />
          <Route path="/contact" element={<PageFrame><Contact /></PageFrame>} />
          <Route path="*" element={<PageFrame><Home /></PageFrame>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
