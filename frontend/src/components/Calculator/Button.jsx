import './Button.css';

function Button({ value, type, onClick }){
    const getButtonClass = () => {
        if (type === 'operator') return 'btn-operator'
        if (type === 'action'){
            return value === 'C' ? 'btn-clear' : 'btn-equals'
        }
        return 'btn-number'
    }

    const getDisplayValue = () => {
        if (value === '/') return '÷'
        if (value === '*') return '×'
        return value
    }

    return (
        <button className={`calculator-btn ${getButtonClass()}`} 
        onClick={() => onClick(value)}>
            {getDisplayValue()}
        </button>
    )

}

export default Button;