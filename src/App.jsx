import { BrowserRouter, Routes, Route } from "react-router-dom";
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

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#d74d0d] text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/product" element={<Allproductpage />} />
            <Route path="/product/:id" element={<Productdetail />} />
            <Route path="/contact-card" element={<ContactCard />} />
            <Route path="/blog" element={<Ourblog />} />
            <Route path="/business" element={<Ourbusines />} />
            <Route path="/about" element={<Aboutus />} />
            <Route path="/partners" element={<Ourpartner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
