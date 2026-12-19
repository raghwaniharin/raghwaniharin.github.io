// src/components/Research.js
import React from "react";
import Terminal, { Prompt, Cursor } from "./Terminal";

const DATASET_URL = "https://www.kaggle.com/competitions/birdclef-2026/data";

const Research = () => (
  <div>
    <div className="pgtitle" id="research">
      <h1>MY RESEARCH</h1>
    </div>

    <div className="section-window">
      <Terminal title="harin@portfolio: ~/research - bash">
        <Prompt>cd research &amp;&amp; ls</Prompt>
        <div className="term-out">
          <span className="term-dir">birdclef-2026/</span>
        </div>

        <Prompt path="~/research">cat birdclef-2026/README.md</Prompt>
        <div className="term-out">
          <h2 className="term-heading"># Bird Acoustics &amp; Species Identification</h2>
          <div className="term-status">status: currently researching</div>
          <p>
            I am currently researching <strong>bird acoustics</strong>: building a system that identifies
            bird species from their sounds using a <strong>multi-taxa dataset</strong>.
          </p>
          <p>
            My dataset and challenge come from the <strong>BirdCLEF 2026</strong> competition on Kaggle,
            which provides the audio recordings this research is built on.
          </p>
          <div className="term-tags">
            <span>#bioacoustics</span>
            <span>#audio-classification</span>
            <span>#machine-learning</span>
          </div>
        </div>

        <Prompt path="~/research">
          open{" "}
          <a className="term-link" href={DATASET_URL} target="_blank" rel="noopener noreferrer">
            {DATASET_URL}
          </a>
        </Prompt>

        <Cursor path="~/research" />
      </Terminal>
    </div>
  </div>
);

export default Research;
