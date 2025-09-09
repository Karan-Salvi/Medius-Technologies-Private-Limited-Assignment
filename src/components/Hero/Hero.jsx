import React from "react";
import "./Hero.css";
import Image from "next/image";

const Hero = () => {
  return (
    <main className="main-hero-container ">
      <section className="hero">
        <h1 className="h1">
          The first <br />
          <span className="grad">AI-powered</span> Mortgage
        </h1>
        <p className="sub">
          Our tech unlocks lower rates, higher chances of approval, and a
          lightning-fast process from approval to closing.
        </p>
        <a className="primary" href="#">
          Start my pre-approval
        </a>
        <div className="meta">
          <span>⏱ ~3 min</span>
          <span>|</span>
          <span>No hard credit check</span>
        </div>
      </section>
      <div
        className=""
        style={{
          width: "100%",
          display: "flex",
          marginTop: "20px",
          justifyContent: "center",
        }}
      >
        <Image src="/images/demo.webp" width={600} height={400} style={{bottom: "0px"}} alt=""></Image>
      </div>
    </main>
  );
};

export default Hero;
