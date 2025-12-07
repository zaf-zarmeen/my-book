import React, { useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

// This component provides an interactive code editor for the textbook
// It allows students to modify and execute code examples directly in the browser
const CodeExample = ({ code, language = 'python', title = 'Interactive Code Example' }) => {
  const [currentCode, setCurrentCode] = useState(code);
  const [executionResult, setExecutionResult] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);

  const handleChange = (e) => {
    setCurrentCode(e.target.value);
  };

  const handleExecute = async () => {
    setIsExecuting(true);
    setExecutionResult('Code execution results will appear here...');
    
    // In a real implementation, this would connect to a code execution service
    // For this example, we'll just simulate execution
    setTimeout(() => {
      setIsExecuting(false);
      setExecutionResult(`Executed ${language} code successfully!\nOutput would appear here in a real implementation.`);
    }, 1500);
  };

  const handleReset = () => {
    setCurrentCode(code);
    setExecutionResult('');
  };

  return (
    <div className="code-example-container">
      <div className="code-example-header">
        <h4>{title}</h4>
        <div className="code-example-actions">
          <button onClick={handleExecute} disabled={isExecuting} className="execute-btn">
            {isExecuting ? 'Executing...' : 'Run Code'}
          </button>
          <button onClick={handleReset} className="reset-btn">
            Reset
          </button>
        </div>
      </div>
      <div className="code-example-editor">
        <textarea
          value={currentCode}
          onChange={handleChange}
          className="code-input"
          rows="12"
        />
      </div>
      <div className="code-example-output">
        <h5>Output:</h5>
        <pre className="output-content">{executionResult}</pre>
      </div>
      <style jsx>{`
        .code-example-container {
          border: 1px solid #ddd;
          border-radius: 8px;
          margin: 20px 0;
          overflow: hidden;
          font-family: monospace;
        }
        
        .code-example-header {
          background-color: #f5f5f5;
          padding: 10px 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .code-example-header h4 {
          margin: 0;
          font-size: 1rem;
        }
        
        .code-example-actions button {
          margin-left: 10px;
          padding: 5px 10px;
          border: 1px solid #007cba;
          background-color: #007cba;
          color: white;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .code-example-actions button:disabled {
          background-color: #cccccc;
          cursor: not-allowed;
        }
        
        .code-input {
          width: 100%;
          padding: 15px;
          border: none;
          font-family: monospace;
          font-size: 14px;
          resize: vertical;
          min-height: 200px;
        }
        
        .code-example-output {
          border-top: 1px solid #ddd;
          padding: 15px;
          background-color: #f8f8f8;
        }
        
        .output-content {
          margin: 0;
          padding: 10px;
          background-color: #000;
          color: #0f0;
          border-radius: 4px;
          min-height: 50px;
          max-height: 200px;
          overflow-y: auto;
          font-family: monospace;
          white-space: pre-wrap;
        }
      `}</style>
    </div>
  );
};

// Wrapper to ensure this runs only in browser environment
const CodeExampleWrapper = (props) => {
  return (
    <BrowserOnly>
      {() => <CodeExample {...props} />}
    </BrowserOnly>
  );
};

export default CodeExampleWrapper;