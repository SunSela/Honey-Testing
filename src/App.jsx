import { useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Nav";
import Footer from "./Components/Footer";
import ContactCard from "./Components/ContactCard";
import Homepage from "./Page/Homepage";
import Allproductpage from "./Page/Allproductpage";
import Productdetail from "./Page/Productdetail";
import Ourblog from "./Page/Ourblog";
import Ourbusines from "./Page/Ourbusines";
import Aboutus from "./Page/Aboutus";
import Ourpartner from "./Page/Ourpartner";
import DocumentaryInterview from "./Page/Documenntary_Interview";
import OrderPage from "./Page/Orderpage";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, left: 0, behavior });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#d74d0d] text-white">
        <Navbar />
        <ScrollToTop />
        <main>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/product" element={<Allproductpage />} />
            <Route path="/product/:id" element={<Productdetail />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/contact-card" element={<ContactCard />} />
            <Route path="/blog" element={<Ourblog />} />
            <Route path="/business" element={<Ourbusines />} />
            <Route path="/about" element={<Aboutus />} />
            <Route path="/partners" element={<Ourpartner />} />
            <Route path="/documentary" element={<DocumentaryInterview />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
