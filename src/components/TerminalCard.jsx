import React from "react";
import "./TerminalCard.css";

const TerminalCard = ({ title, command, children }) => {
  return (
    <div className="terminal-card">
      {/* Header */}
      <div className="terminal-header">
        <div className="circle red"></div>
        <div className="circle yellow"></div>
        <div className="circle green"></div>
        <span>{title}</span>
      </div>

      {/* Body */}
      <div className="terminal-body">
        <p>
          <span className="prompt">$</span> {command}
        </p>

        {children}

        <p>
          <span className="prompt">$</span>{" "}
          <span className="cursor-blink">_</span>
        </p>
      </div>
    </div>
  );
};

export default TerminalCard;