import { useState } from "react";
import "./FormFields.scss";
import { Field } from "formik";

interface Props {
  label?: string;
  addEduExpLabel?: string;
  baseClassName?: string;
  onChange?: (event:any) => void;
  name?: string;
  value?: any;
  errors?: string;
}

function Dropdown(props: Props) {
  const { label, baseClassName, onChange, value, name, errors, addEduExpLabel } = props;
  const [addEducation, setAddEducation] = useState<any[]>([]);
  const [education, setEducation] = useState({});
  const [startYear, setstartyear] = useState();
  const [endYear, setEndyear] = useState();

  const renderAddEducation = (item: any, index: number) => {
    return(
      <option value={item.value} key={index}>{item.label}</option>
    )
  }

  const handleAddEducation = (e:any) => {
    if(e.target.value !== "") {
      setEducation({value: e.target.value.toLowerCase(), label: e.target.value});
    }
  }

  const handleDeleteEducation = (indextoDelete: number) => {
    const modifiedEducation = addEducation.filter((item:any, index: number) => index !== indextoDelete);
    setAddEducation(modifiedEducation);
  }

  const renderShowEducation = (item:any, index: number) => {
    return(
      <div style={{display: "flex", alignItems : "center"}} key={index}>
        <span>{item.label}</span>
        <span style={{padding: "0 1rem"}}>{item.startYear}</span>
        <span>{item.endYear}</span>
        <button onClick={()=> handleDeleteEducation(index)} style={{marginLeft: "1rem"}}>delete</button>
      </div>
    )
  }

  return (
    <div className={`input-container ${baseClassName}`}>
      <label htmlFor="Add education">Add {addEduExpLabel}</label>
      <input type="text" onChange={handleAddEducation} />
      <input type="number" placeholder="start year" onChange={(e)=> setstartyear(e.target.value as any)} />
      <input type="number" placeholder="end year" onChange={(e)=> setEndyear(e.target.value as any)}/>
      <button style={{margin: '1rem 0', padding: '8px'}} onClick={() => {setAddEducation((prev)=> ([...prev, {...education, startYear: startYear, endYear: endYear}]))}}>Add {addEduExpLabel}</button>

      {addEducation.map(renderShowEducation)}

      <span className="input-label">{label}</span>
      <select name={name} value={value} onChange={onChange}>{addEducation.map(renderAddEducation)}</select>
      {errors ? <span className="input-errors">{errors}</span> : <></>}
    </div>
  )
}

export default Dropdown;