class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.isDegrees = true;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.currentPrefix = null;
        this.currentSuffix = null;
        this.isResult = false;
    }

    delete() {
        if (this.isResult) return;
        if (this.currentOperand === '0' || this.currentOperand.length === 1 || (this.currentOperand.length === 2 && this.currentOperand.startsWith('-'))) {
            this.currentOperand = '0';
            return;
        }
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    appendNumber(number) {
        if (this.isResult) {
            this.currentOperand = '0';
            this.isResult = false;
        }
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    toggleAngleMode() {
        this.isDegrees = !this.isDegrees;
        document.getElementById('toggle-mode').innerText = this.isDegrees ? 'DEG' : 'RAD';
    }

    chooseScientific(func) {
        const prefixes = ['sin', 'cos', 'tan', 'sqrt', 'log', 'ln'];
        const suffixes = ['x2', 'x3'];
        const constants = ['pi', 'e'];
        
        if (prefixes.includes(func)) {
            this.currentPrefix = func;
            if (this.isResult) this.isResult = false;
        } else if (suffixes.includes(func)) {
            this.currentSuffix = func;
            if (this.isResult) this.isResult = false;
        } else if (constants.includes(func)) {
            if (this.isResult) this.isResult = false;
            if (func === 'pi') this.currentOperand = Math.PI.toString();
            if (func === 'e') this.currentOperand = Math.E.toString();
        } else if (func === 'sign') {
            this.currentOperand = (parseFloat(this.currentOperand) * -1).toString();
        }
        this.updateDisplay();
    }

    fixPrecision(num) {
        if (typeof num !== 'number' || isNaN(num)) return num;
        return parseFloat(num.toPrecision(14));
    }

    evaluateCurrent() {
        let val = parseFloat(this.currentOperand);
        if (isNaN(val)) return 0;
        
        let angleVal = val;
        if (this.isDegrees) {
            angleVal = val * (Math.PI / 180);
        }
        
        if (this.currentPrefix) {
            switch (this.currentPrefix) {
                case 'sin': 
                    val = Math.sin(angleVal); 
                    if (Math.abs(val) < 1e-12) val = 0;
                    break;
                case 'cos': 
                    val = Math.cos(angleVal); 
                    if (Math.abs(val) < 1e-12) val = 0;
                    break;
                case 'tan': 
                    if (this.isDegrees && Math.abs(val % 180) === 90) { alert("Infinity"); return NaN; }
                    val = Math.tan(angleVal); 
                    if (Math.abs(val) < 1e-12) val = 0;
                    break;
                case 'sqrt': 
                    if(val < 0) { alert("Invalid input for square root"); return NaN; }
                    val = Math.sqrt(val); 
                    break;
                case 'log': 
                    if(val <= 0) { alert("Invalid input for log"); return NaN; }
                    val = Math.log10(val); 
                    break;
                case 'ln': 
                    if(val <= 0) { alert("Invalid input for ln"); return NaN; }
                    val = Math.log(val); 
                    break;
            }
        }
        
        if (this.currentSuffix) {
            switch (this.currentSuffix) {
                case 'x2': val = Math.pow(val, 2); break;
                case 'x3': val = Math.pow(val, 3); break;
            }
        }
        
        return this.fixPrecision(val);
    }

    chooseOperation(operation) {
        if (this.currentOperand === '0' && this.previousOperand === '' && !this.currentPrefix && !this.currentSuffix) return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        const evaluated = this.evaluateCurrent();
        if (isNaN(evaluated)) {
            this.clear();
            return;
        }
        
        this.operation = operation;
        this.previousOperand = evaluated.toString();
        this.currentOperand = '0';
        this.currentPrefix = null;
        this.currentSuffix = null;
        this.isResult = false;
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = this.evaluateCurrent();
        
        if (isNaN(current)) {
            this.clear();
            return;
        }

        if (isNaN(prev)) {
            if (this.previousOperand === '' && (this.currentPrefix || this.currentSuffix)) {
                computation = current;
            } else {
                return;
            }
        } else {
            switch (this.operation) {
                case '+': computation = prev + current; break;
                case '-': computation = prev - current; break;
                case '×': computation = prev * current; break;
                case '÷':
                    if (current === 0) {
                        alert("Cannot divide by zero");
                        this.clear();
                        return;
                    }
                    computation = prev / current;
                    break;
                case '^': computation = Math.pow(prev, current); break;
                default: return;
            }
        }
        
        computation = this.fixPrecision(computation);
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.currentPrefix = null;
        this.currentSuffix = null;
        this.isResult = true;
    }

    formatPrefix(prefix) {
        if (prefix === 'sqrt') return '√';
        return prefix;
    }

    formatSuffix(suffix) {
        if (suffix === 'x2') return '²';
        if (suffix === 'x3') return '³';
        return suffix;
    }

    getDisplayNumber(numberStr) {
        if (numberStr === '-' || numberStr === '') return numberStr;
        const stringNumber = numberStr.toString();
        if (stringNumber.includes('e')) return stringNumber; 
        
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '0';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (stringNumber.startsWith('-') && integerDisplay === '0') {
           integerDisplay = '-0';
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        let displayStr = this.getDisplayNumber(this.currentOperand);
        
        if (this.currentPrefix) {
            displayStr = `${this.formatPrefix(this.currentPrefix)}(${displayStr})`;
        }
        if (this.currentSuffix) {
            displayStr = `${displayStr}${this.formatSuffix(this.currentSuffix)}`;
        }
        
        this.currentOperandElement.innerText = displayStr;
        
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const sciButtons = document.querySelectorAll('[data-sci]');
const equalsButton = document.getElementById('equals');
const deleteButton = document.getElementById('delete');
const clearButton = document.getElementById('clear');
const toggleModeButton = document.getElementById('toggle-mode');
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');

const calculator = new Calculator(previousOperandElement, currentOperandElement);

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
        calculator.updateDisplay();
        animateButton(button);
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operation);
        calculator.updateDisplay();
        animateButton(button);
    });
});

sciButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseScientific(button.dataset.sci);
        animateButton(button);
    });
});

equalsButton.addEventListener('click', () => {
    calculator.compute();
    calculator.updateDisplay();
    animateButton(equalsButton);
});

clearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
    animateButton(clearButton);
});

deleteButton.addEventListener('click', () => {
    calculator.delete();
    calculator.updateDisplay();
    animateButton(deleteButton);
});

toggleModeButton.addEventListener('click', () => {
    calculator.toggleAngleMode();
});

document.addEventListener('keydown', e => {
    let key = e.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        calculator.appendNumber(key);
        calculator.updateDisplay();
        const btn = Array.from(numberButtons).find(b => b.dataset.number === key);
        if(btn) animateButton(btn);
    }
    
    if (key === '+' || key === '-' || key === '^') {
        calculator.chooseOperation(key);
        calculator.updateDisplay();
        const btn = Array.from(operationButtons).find(b => b.dataset.operation === key);
        if(btn) animateButton(btn);
    }
    
    if (key === '*' || key === 'x') {
        calculator.chooseOperation('×');
        calculator.updateDisplay();
        const btn = Array.from(operationButtons).find(b => b.dataset.operation === '×');
        if(btn) animateButton(btn);
    }
    
    if (key === '/' || key === '÷') {
        e.preventDefault(); 
        calculator.chooseOperation('÷');
        calculator.updateDisplay();
        const btn = Array.from(operationButtons).find(b => b.dataset.operation === '÷');
        if(btn) animateButton(btn);
    }
    
    if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculator.compute();
        calculator.updateDisplay();
        animateButton(equalsButton);
    }
    
    if (key === 'Backspace') {
        calculator.delete();
        calculator.updateDisplay();
        animateButton(deleteButton);
    }
    
    if (key === 'Escape') {
        calculator.clear();
        calculator.updateDisplay();
        animateButton(clearButton);
    }
});

function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 100);
}
