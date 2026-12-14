import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar";
import Home from "./pages/Home/Home";
import WhoWeAre from "./pages/Who we are/WhoWeAre";
import Faq from "./pages/Faq/Faq";
import ForexExpro from "./pages/Forex Expo Dubai/ForexExpo";
import ContactUS from "./pages/Contact Us/ContactUS";
import Footer from "./Components/Footer";
import CustomCursor from "./Components/CustomCursor";
//import EmailPopup from "./Components/EmailPopup";
import ScrollToTopButton from "./Components/ScrollToTopButton";
import TopBar from "./Components/TopBar";
import BlackFridayPopup from "./Components/BlackFridayPopup";

import "./brand-colors.css";

function App() {
  return (
    <Router>      
      <CustomCursor />
      <BlackFridayPopup />
      {/*<EmailPopup />*/}
      <div className="bg-[#06080e]">
        <TopBar />
        <NavBar />
        <div className="mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/who-we-are" element={<div className="flx-inner-pages"><WhoWeAre /></div>} />
            <Route path="/faqs" element={<div className="flx-inner-pages"><Faq /></div>} />
            <Route path="/contact-us" element={<div className="flx-inner-pages"><ContactUS /></div>} />
            <Route path="/forex-expo-dubai" element={<div className="flx-inner-pages"><ForexExpro /></div>} />
          </Routes>
        </div>
        <Footer />
      </div>
      <ScrollToTopButton />
    </Router>
    
  );
}

export default App;
