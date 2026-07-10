import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import SchoolLogHero from "./components/SchoolLogHero";
import Services from "./components/Services";
import BenefitsSection from "./components/BenefitsSection";
import GuideSection from "./components/GuideSection";
import FAQSection from "./components/FAQSection";
import Career from "./components/Career";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SchoolERP from "./components/SchoolERP";
import Login from "./components/Login";



function App(){

  return(
    <>

      <Navbar />

      <Routes>

        <Route 
          path="/" 
          element={
            <>
              <Banner />
              <SchoolLogHero />
              <Services />
              <BenefitsSection />
              <GuideSection />
              <FAQSection />
            </>
          }
        />
        <Route path="/login" element={<Login />} />

        <Route 
  path="/schoolERP" 
  element={<SchoolERP />}
/>


        <Route 
          path="/career" 
          element={<Career />}
        />


        <Route 
          path="/contact" 
          element={<Contact />}
        />

      </Routes>


      <Footer />

    </>
  );
}

export default App;