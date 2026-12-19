// src/components/VSCodeWindow.js
// Dark VS Code-style window that wraps a single project.
import React from "react";

const VSCodeWindow = ({ file, children }) => (
  <div className="vsc-window">
    <div className="vsc-titlebar">
      <span className="vsc-logo"><i className="bi bi-code-slash" /></span>
      <span className="vsc-menu">
        <span>File</span><span>Edit</span><span>Selection</span><span>View</span>
        <span>Go</span><span>Run</span><span>Terminal</span><span>Help</span>
      </span>
      <span className="vsc-title">{file} - portfolio - Visual Studio Code</span>
      <span className="win-controls"><i>&#8212;</i><i>&#9744;</i><i>&#10005;</i></span>
    </div>
    <div className="vsc-main">
      <div className="vsc-activity">
        <i className="bi bi-files" />
        <i className="bi bi-search" />
        <i className="bi bi-diagram-2" />
        <i className="bi bi-grid" />
      </div>
      <div className="vsc-editor">
        <div className="vsc-tabs">
          <span className="vsc-tab"><i className="bi bi-markdown" /> {file} <b>&#10005;</b></span>
        </div>
        <div className="vsc-breadcrumb">portfolio &rsaquo; projects &rsaquo; {file}</div>
        <div className="vsc-content">{children}</div>
      </div>
    </div>
    <div className="vsc-status">
      <span><i className="bi bi-git" /> main</span>
      <span><i className="bi bi-x-circle" /> 0 <i className="bi bi-exclamation-triangle" /> 0</span>
      <span className="vsc-status-right">Ln 1, Col 1</span>
      <span>Spaces: 2</span>
      <span>UTF-8</span>
      <span>Markdown</span>
    </div>
  </div>
);

export default VSCodeWindow;
