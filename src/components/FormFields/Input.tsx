import "./FormFields.scss";
import { type HTMLInputTypeAttribute } from 'react';

interface Props {
  label?: string;
  baseClassName?: string;
  inputType?: HTMLInputTypeAttribute;
  onChange?: (event:any) => void;
  name?: string;
  value?: any;
  placeholder?: string;
  min?: number;
  max?: number;
  errors?: string;
}

function InputComponent(props: Props) {
  const { label, inputType, baseClassName, onChange, value, name, errors, min, max } = props;

  
  return (
    <div className={`input-container ${baseClassName}`}>
      <span className="input-label">{label}</span>
      <input type={inputType} onChange={onChange} value={value} name={name} min={min} max={max} />
      {errors ? <span className="input-errors">{errors}</span> : <></>}
    </div>
  )
}

export default InputComponent