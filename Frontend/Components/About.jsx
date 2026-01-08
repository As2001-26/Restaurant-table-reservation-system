import React from 'react';
import { Link } from "react-router-dom";
import {  HiOutlineArrowNarrowRight } from "react-icons/hi";
import about from "../src/assets/about.png";
const About = () => {
  return (
    <section className='about' id="about">
        <div className="container">
        <div className="banner">
            <div className="top">
                <h1 className="heading">ABOUT US</h1>
                 <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
                Food is more than a meal at our restaurant—it’s an experience crafted with passion, freshness, and authentic flavors. Every dish on our menu is prepared with the finest ingredients to bring you comfort, joy, and unforgettable taste. Whether you’re here for a quick bite, a family dinner, or a special celebration, we aim to make every moment delicious and memorable. 
                With warm hospitality and a blend of traditional and modern recipes, we serve food that satisfies your heart as much as your appetite.
            </p>
            <Link to={"/"}>Explore Menu <span>
                <HiOutlineArrowNarrowRight />
                </span>
                </Link>
            </div>
            <div className="banner">
                <img src={about} alt="about"/>

            </div>
        </div>
    </section>
  );
};

export default About;
