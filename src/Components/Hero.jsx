import React from "react";

const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>TASTE THE BEST KFC CHICKEN</h1>
          <p>
            Kentucky Fried Chicken (KFC), founded by Harland Sanders in 1930, is
            a globally recognized fast-food chain renowned for its signature
            fried chicken, which is seasoned with a secret blend of 11 herbs and
            spices developed by Sanders himself. The company's journey began
            with a roadside restaurant in Corbin, Kentucky, during the Great
            Depression, and it officially launched its franchising model in
            1952, marking the beginning of its rapid expansion across the United
            States. KFC's iconic brand identity, anchored by the image of
            Colonel Sanders and the slogan "Finger Lickin' Good," has remained a
            cornerstone of its marketing strategy, contributing significantly to
            its widespread recognition and enduring appeal.
          </p>
          <div className="hero-btns">
            <button className="btn-1">ORDER NOW</button>
            <button className="btn-2">KFC CHICKEN</button>
          </div>
          <div className="shopping">
            <p>Also available on</p>
            <div className="hero-icons">
              <img src="./public/REACT JS IMAGES-1/swiggy.webp" alt="swiggy" />
              <img src="./public/REACT JS IMAGES-1/zomato.webp" alt="zomato" />
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="./public/REACT JS IMAGES-1/kfc_png.webp" alt="kfc" />
        </div>
      </section>
    </>
  );
};

export default Hero;
