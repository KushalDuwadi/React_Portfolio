// Terminal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../assets/mock';
import { X } from 'lucide-react';

const Terminal = ({ isOpen, onClose, runExternalCommand }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Terminal v1.0.0 - Type "help" for commands' }
  ]);

  const inputRef = useRef(null);
  const historyRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  useEffect(() => {
    if (historyRef.current) historyRef.current.scrollTop = historyRef.current.scrollHeight;
  }, [history]);

  // Run command from mock
  const runCommand = (cmd) => {
    const command = cmd.toLowerCase().trim();

    // Handle clear first
    if (command === 'clear') {
      setHistory([{ type: 'system', text: 'Terminal cleared' }]);
      return;
    }

    // Add user input to history
    setHistory(prev => [...prev, { type: 'input', text: `$ ${cmd}` }]);

    // Find command in mock
    const mockCommand = portfolioData.terminalCommands.find(c => c.cmd === command);

    if (!mockCommand) {
      setHistory(prev => [...prev, {
        type: 'error',
        text: `Command not found: ${cmd}. Type "help" for available commands.`
      }]);
      return;
    }

    // Open GitHub if needed
    if (mockCommand.cmd === 'github') {
      window.open(portfolioData.social.find(s => s.name === 'GitHub').link, '_blank');
    }

    const type = mockCommand.cmd === 'matrix' ? 'matrix' : 'output';
    setHistory(prev => [...prev, { type, text: mockCommand.output }]);

    // Optional callback to run external actions
    if (runExternalCommand) runExternalCommand(command);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      runCommand(input.trim());
      setInput('');
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '90%',
      maxWidth: '800px',
      height: '500px',
      backgroundColor: '#0a0a0a',
      border: '2px solid #39ff14',
      boxShadow: '0 0 30px rgba(57, 255, 20, 0.3)',
      zIndex: 9999,
      fontFamily: 'monospace',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 16px',
        backgroundColor: '#1a1a1a',
        borderBottom: '1px solid #39ff14',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ color: '#39ff14', fontSize: '14px', fontWeight: 'bold' }}>
          TERMINAL v1.0.0
        </span>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#39ff14',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <X size={20} />
        </button>
      </div>

      {/* History */}
      <div
        ref={historyRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px',
          fontSize: '14px'
        }}
      >
        {history.map((item, idx) => (
          <div key={idx} style={{
            marginBottom: '8px',
            color: item.type === 'input' ? '#00f5ff' :
                   item.type === 'error' ? '#ff0040' :
                   item.type === 'matrix' ? '#39ff14' :
                   '#e0e0e0',
            whiteSpace: 'pre-wrap',
            textShadow: item.type === 'matrix' ? '0 0 5px #39ff14' : 'none'
          }}>
            {item.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} style={{
        padding: '12px 16px',
        borderTop: '1px solid #39ff14',
        backgroundColor: '#1a1a1a',
        display: 'flex',
        gap: '8px'
      }}>
        <span style={{ color: '#39ff14' }}>$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            outline: 'none',
            color: '#00f5ff',
            fontFamily: 'monospace',
            fontSize: '14px'
          }}
          placeholder="Type a command..."
        />
      </form>
    </div>
  );
};

export default Terminal;