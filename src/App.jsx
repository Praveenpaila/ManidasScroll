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
      <Nav />
      <main>
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="products">
          <Products />
        </section>
        <section id="infrastructure">
          <InfraStructure />
        </section>
        <section id="financial">
          <Financial />
        </section>
        <section id="contact">
          <ContactUs />
        </section>
      </main>
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
};

export default App;
