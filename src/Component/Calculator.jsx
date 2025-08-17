import React, { Component } from 'react';
import './Calculator.css';

class Calculator extends Component {
  constructor(props) {
    super(props);
    this.state = {
      displayValue: '0',
      operator: null,
      waitingForOperand: false,
      storeValue: null,
    };
  }

  // Handle number & dot
  handleDigitClick = (digit) => {
    const { displayValue, waitingForOperand } = this.state;

    // prevent multiple decimals
    if (digit === '.' && displayValue.includes('.')) return;

    if (waitingForOperand) {
      this.setState({
        displayValue: String(digit),
        waitingForOperand: false,
      });
    } else {
      this.setState({
        displayValue: displayValue === '0' && digit !== '.'
          ? String(digit)
          : displayValue + digit,
      });
    }
  };

  // Handle operators
  handleOperatorClick = (nextOperator) => {
    const { displayValue, operator, storeValue } = this.state;
    const inputValue = parseFloat(displayValue);

    if (operator && !isNaN(storeValue)) {
      const result = this.Calculator(storeValue, inputValue, operator);
      this.setState({
        displayValue: String(result),
        operator: nextOperator,
        waitingForOperand: true,
        storeValue: result,
      });
    } else {
      this.setState({
        operator: nextOperator,
        waitingForOperand: true,
        storeValue: inputValue,
      });
    }
  };

  // Equals
  handleEqualClick = () => {
    const { displayValue, operator, storeValue } = this.state;
    const inputValue = parseFloat(displayValue);

    if (operator && !isNaN(storeValue)) {
      const result = this.Calculator(storeValue, inputValue, operator);
      this.setState({
        displayValue: String(result),
        operator: null,
        waitingForOperand: true,
        storeValue: result,
      });
    }
  };

  // Clear All
  handleClearClick = () => {
    this.setState({
      displayValue: '0',
      operator: null,
      waitingForOperand: false,
      storeValue: null,
    });
  };

  // Backspace
  handleBackspace = () => {
    const { displayValue } = this.state;
    this.setState({
      displayValue: displayValue.length > 1
        ? displayValue.slice(0, -1)
        : '0',
    });
  };

  // Toggle Sign
  handleToggleSign = () => {
    const { displayValue } = this.state;
    this.setState({
      displayValue: displayValue.charAt(0) === '-'
        ? displayValue.substring(1)
        : '-' + displayValue,
    });
  };

  // Percentage
  handlePercentage = () => {
    const { displayValue } = this.state;
    const value = parseFloat(displayValue);

    if (!isNaN(value)) {
      this.setState({
        displayValue: String(value / 100),
      });
    }
  };

  // Core Calculator Logic
  Calculator = (value1, value2, operator) => {
    switch (operator) {
      case '+':
        return value1 + value2;
      case '-':
        return value1 - value2;
      case '*':
        return value1 * value2;
      case '/':
        return value2 !== 0 ? value1 / value2 : "Error";
      default:
        return value2;
    }
  };

  // Keyboard Support
  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }

  handleKeyDown = (event) => {
    const { key } = event;
    if (!isNaN(key)) {
      this.handleDigitClick(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
      this.handleOperatorClick(key);
    } else if (key === 'Enter' || key === '=') {
      this.handleEqualClick();
    } else if (key === 'Backspace') {
      this.handleBackspace();
    } else if (key === '.') {
      this.handleDigitClick('.');
    } else if (key === '%') {
      this.handlePercentage();
    }
  };

  render() {
    const { displayValue } = this.state;
    return (
      <div className="calculator">
        <h1>Calculator</h1>
        <div className="display">{displayValue}</div>
        <div className="buttons">
          <div className="row">
            <button onClick={() => this.handleDigitClick(7)}>7</button>
            <button onClick={() => this.handleDigitClick(8)}>8</button>
            <button onClick={() => this.handleDigitClick(9)}>9</button>
            <button onClick={() => this.handleOperatorClick('/')}>/</button>
          </div>

          <div className="row">
            <button onClick={() => this.handleDigitClick(4)}>4</button>
            <button onClick={() => this.handleDigitClick(5)}>5</button>
            <button onClick={() => this.handleDigitClick(6)}>6</button>
            <button onClick={() => this.handleOperatorClick('*')}>*</button>
          </div>

          <div className="row">
            <button onClick={() => this.handleDigitClick(1)}>1</button>
            <button onClick={() => this.handleDigitClick(2)}>2</button>
            <button onClick={() => this.handleDigitClick(3)}>3</button>
            <button onClick={() => this.handleOperatorClick('-')}>-</button>
          </div>

          <div className="row">
            <button onClick={() => this.handleDigitClick(0)}>0</button>
            <button onClick={() => this.handleDigitClick('.')}>.</button>
            <button onClick={this.handleEqualClick}>=</button>
            <button onClick={() => this.handleOperatorClick('+')}>+</button>
          </div>

          <div className="row">
            <button onClick={this.handleToggleSign}>±</button>
            <button onClick={this.handlePercentage}>%</button>
            <button onClick={this.handleBackspace}>⌫</button>
            <button onClick={this.handleClearClick}>C</button>
          </div>
        </div>
      </div>
    );
  }
}

export default Calculator;
