import React from "react";
import "../App.css";
const Hero = () => {
  return (
    <div className="container">
      <div className="inner_container">
        <div className="column1">
          <div className="title">
            YOUR FEET DESERVE <br />
            THE BEST
          </div>
          <div className="subtitle">
            Your feet deserve the best and we are here to <br /> help you with
            our shoes. Your feet deserves <br /> the best and and we are here to
            help you with our <br /> shoes.{" "}
          </div>
          <div className="buttons">
            <div className="shop_btn login_button">Shop Now</div>
            <div className="category_btn login_button"style={{
                backgroundColor: "white",
                border: "2px solid black"
            }}>Category</div>
          </div>
          <p>Also available on</p>
          <div className="links">
            <a href="https://www.flipkart.com/">
              <img src="/Flipkart.png" alt="Flipkart" />
            </a>
            <a href="https://www.amazon.com/">
              <img src="/amazon.webp" alt="amazon" />
            </a>
          </div>
        </div>
        <div className="column2">
            <img src="/nike.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
