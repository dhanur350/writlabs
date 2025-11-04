import "./FormFields.scss";

interface Props {
  label?: string;
  baseClassName?: string;
  onChange?: (event:any) => void;
  name?: string;
  value?: any;
  errors?: string;
}

function InputTextAreaComponent(props: Props) {
  const { label, baseClassName, onChange, value, name, errors } = props;

  
  return (
    <div className={`input-container ${baseClassName}`}>
      <span className="input-label">{label}</span>
      <textarea rows={5} cols={60} onChange={onChange} value={value} name={name} />
      {errors ? <span className="input-errors">{errors}</span> : <></>}
    </div>
  )
}

export default InputTextAreaComponent;