// src/components/Terminal.js
// Dark bash-style terminal window used by the Home and Research sections.
import React from "react";

export const Prompt = ({ path = "~", children }) => (
  <div className="term-line">
    <span className="term-prompt">harin@portfolio:{path}$</span>{" "}
    <span className="term-cmd">{children}</span>
  </div>
);

export const Cursor = ({ path = "~" }) => (
  <div className="term-line">
    <span className="term-prompt">harin@portfolio:{path}$</span>{" "}
    <span className="term-cursor" />
  </div>
);

const Terminal = ({ title = "harin@portfolio: ~", children }) => (
  <div className="term-window">
    <div className="term-bar">
      <span className="term-dot red" />
      <span className="term-dot yellow" />
      <span className="term-dot green" />
      <span className="term-title">{title}</span>
    </div>
    <div className="term-body">{children}</div>
  </div>
);

export default Terminal;
