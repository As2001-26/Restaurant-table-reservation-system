import React from 'react'
import hero1 from "../src/assets/hero1.png";
import threelines from "../src/assets/threelines.svg";
import logo from "../src/assets/logo.svg";
import hero2 from "../src/assets/hero2.png";
import Navbar from './Navbar';
const HeroSection = () => {
  return (
    <section className='heroSection' id="heroSection">
      <Navbar/>
      <div className="container">
        <div className="banner">
            <div className="largeBox"><h1 className='title'>Delicious</h1></div>
            <div className="combined_boxes">
                <div className="imageBox">
                <img src={hero1} alt="hero1" />
                </div>
                <div className='textAndLogo'>
                  <div className='textWithSvg'>
                    <h1 className='title'>Food</h1>
                     <h1 className='title dishes_title'>Dishes</h1>
                      <img src={threelines} alt="three"/>
                  </div>
                  <img src={logo} alt="logo" className="logo"/>
                </div>
            </div>
        </div>
        <div className="banner">
          <div className="imageBox">
            <img src={hero2} alt="hero2"/>
          </div>
          <h1 className="title dishes_title">Dishes</h1>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
