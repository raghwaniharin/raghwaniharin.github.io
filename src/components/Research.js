// src/components/Research.js
import React from "react";

const Research = () => (
  <div>
    <div className="pgtitle" id="research">
      <h1>MY RESEARCH</h1>
    </div>

    <div className="box1 research-card">
      <div className="left">
        <h1 className="redtitle">Bird Acoustics &amp; Species Identification</h1>
        <h3>Current Research - Machine Learning with Python</h3>

        <p className="listtg">
          I am currently researching <strong>bird acoustics</strong>: building a system that identifies
          bird species from their sounds using a <strong>multi-taxa dataset</strong>.
        </p>

        <p className="listtg">
          My dataset and challenge come from the <strong>BirdCLEF 2026</strong> competition on Kaggle,
          which provides the audio recordings this research is built on.
        </p>

        <div className="research-tags">
          <span>Bioacoustics</span>
          <span>Audio Classification</span>
          <span>Machine Learning</span>
          <span>Python</span>
        </div>
      </div>

      <div className="right">
        <i className="bi bi-soundwave research-icon" aria-hidden="true"></i>
        <div className="button-container">
          <button
            title="View the BirdCLEF 2026 dataset on Kaggle"
            onClick={() =>
              window.open("https://www.kaggle.com/competitions/birdclef-2026/data", "_blank", "noopener,noreferrer")
            }
          >
            VIEW BIRDCLEF 2026 DATASET
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Research;
