import React, { Component } from 'react';
import './APP.css';

class Calculator extends Component {
    constructor(props) {
        super(props);
        this.state = {
            displayValue: '0',
            operator: null,
            firstValue: null,
            waitingForSecondValue: false
        };
    }

    inputDigit = (digit) => {
        const { displayValue, waitingForSecondValue } = this.state;

        if (waitingForSecondValue) {
            this.setState({
                displayValue: String(digit),
                waitingForSecondValue: false
            });
        } else {
            this.setState({
                displayValue: displayValue === '0' ? String(digit) : displayValue + digit
            });
        }
    };

    inputDecimal = () => {
        const { displayValue, waitingForSecondValue } = this.state;

        if (waitingForSecondValue) {
            this.setState({
                displayValue: '.',
                waitingForSecondValue: false
            });
        } else if (displayValue.indexOf('.') === -1) {
            this.setState({
                displayValue: displayValue + '.',
                waitingForSecondValue: false
            });
        }
    };

    calculate = (first, second, operator) => {
        const a = parseFloat(first);
        const b = parseFloat(second);

        if (operator === '+') return a + b;
        if (operator === '-') return a - b;
        if (operator === '*') return a * b;
        if (operator === '/') return b === 0 ? 'Error' : a / b;

        return second;
    };

    handleOperator = (nextOperator) => {
        const { firstValue, displayValue, operator } = this.state;
        const inputValue = parseFloat(displayValue);

        if (firstValue == null) {
            this.setState({ firstValue: inputValue });
        } else if (operator) {
            const result = this.calculate(firstValue, inputValue, operator);
            this.setState({
                firstValue: result === 'Error' ? null : result,
                displayValue: String(result)
            });
        }

        this.setState({
            waitingForSecondValue: true,
            operator: nextOperator === '=' ? null : nextOperator
        });
    };

    clearDisplay = () => {
        this.setState({
            displayValue: '0',
            operator: null,
            firstValue: null,
            waitingForSecondValue: false
        });
    };

    render() {
        const { displayValue } = this.state;

        return (
            <div className="calculator">
                <div className="display" data-testid="display">{displayValue}</div>

                <div className="keys">
                    <button className="button" onClick={() => this.inputDigit(7)}>7</button>
                    <button className="button" onClick={() => this.inputDigit(8)}>8</button>
                    <button className="button" onClick={() => this.inputDigit(9)}>9</button>
                    <button className="button operator" onClick={() => this.handleOperator('/')}>÷</button>

                    <button className="button" onClick={() => this.inputDigit(4)}>4</button>
                    <button className="button" onClick={() => this.inputDigit(5)}>5</button>
                    <button className="button" onClick={() => this.inputDigit(6)}>6</button>
                    <button className="button operator" onClick={() => this.handleOperator('*')}>×</button>

                    <button className="button" onClick={() => this.inputDigit(1)}>1</button>
                    <button className="button" onClick={() => this.inputDigit(2)}>2</button>
                    <button className="button" onClick={() => this.inputDigit(3)}>3</button>
                    <button className="button operator" onClick={() => this.handleOperator('-')}>−</button>

                    <button className="button" onClick={() => this.inputDigit(0)}>0</button>
                    <button className="button" onClick={this.inputDecimal}>.</button>
                    <button className="button" onClick={this.clearDisplay}>AC</button>
                    <button className="button operator" onClick={() => this.handleOperator('+')}>+</button>

                    <button className="button equals" onClick={() => this.handleOperator('=')}>=</button>
                </div>
            </div>
        );
    }
}

export default Calculator;