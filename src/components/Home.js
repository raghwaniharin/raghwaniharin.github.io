// src/components/Home.js
import React from "react";
import Terminal, { Prompt, Cursor } from "./Terminal";

const Home = () => (
  <div id="home">
    <div className="picdiv">
      <img src="rs/jeet/pic1.jpg" className="pic1" alt="Profile Pic" />
    </div>

    <div className="section-window">
      <Terminal title="harin@portfolio: ~ - bash">
        <Prompt>whoami</Prompt>
        <div className="term-out">
          <h1 className="term-name">HARIN RAMJI</h1>
          <div className="term-role">Software Engineering Student</div>
        </div>

        <Prompt>cat about.txt</Prompt>
        <div className="term-out">
          <p>
            I am a Software Engineer and currently a Master's student at Unitec.
            This website serves as a portfolio, showcasing my projects and highlighting my
            technical competencies and creative abilities.
          </p>
          <p>
            Each project featured here has played a pivotal role in my growth, allowing me to learn and apply
            new technologies. I am enthusiastic about continuing this journey of exploration and innovation by
            developing more impactful projects in the future.
          </p>
          <p>
            This website was built using React, marking my first hands-on experience with this dynamic library.
            Throughout the development process, I gained valuable insights into React's component-based
            architecture and state management, which allowed me to create an efficient and user-friendly interface.
          </p>
        </div>

        <Cursor />
      </Terminal>
    </div>
  </div>
);

export default Home;
