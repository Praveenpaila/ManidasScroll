import React, { useEffect } from "react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import Products from "./pages/Products";
import InfraStructure from "./pages/InfraStructure";
import Financial from "./pages/Financial";
import { useDispatch } from "react-redux";
import { setImages } from "./store/image";
import { setVideos } from "./store/videos";
import assets from "./assets/assets";
const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setImages(assets.images));
    dispatch(
      setVideos({
        one: assets.products.one,
        two: assets.products.two,
        three: assets.products.three,
      }),
    );
  }, []);
  return (
    <div>
      <Nav></Nav>
      <main>
        <section id="home" className="pageSection">
          <Home />
        </section>
        <section id="about" className="pageSection">
          <About />
        </section>
        <section id="products" className="pageSection">
          <Products />
        </section>
        <section id="infrastructure" className="pageSection">
          <InfraStructure />
        </section>
        <section id="financial" className="pageSection">
          <Financial />
        </section>
        <section id="contact" className="pageSection">
          <ContactUs />
        </section>
      </main>
      <div className="footer">
        <Footer></Footer>
      </div>
    </div>
  );
};

export default App;
