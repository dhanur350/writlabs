
import './UserForm.scss';
import InputComponent from '../FormFields/Input';
import { Form, Formik } from 'formik';
import InputTextAreaComponent from '../FormFields/TextArea';
import { useEffect, useState } from 'react';
import Dropdown from '../FormFields/Dropdown';
import ModalPopup from '../ModalPopup';

/*
First Name
Last Name
Email
Phone
DOB (Date picker)
Address (Text Area)
Education (dynamic sub-form to open in a modal)
Degree(dropdown)
College(Input)
Start Year (Year Picker)
End Year (Year Picker)
Experience (dynamic sub-form to open in modal)
Company Name(dropdown)
Start Month & Year (Month and Year Picker)
End Month & Year (Month and Year Picker)
*/

interface Props {
  setUserList: (state: any) => void;
  initialValues?: any;
}

function UserForm(props: Props) {
  const { setUserList, initialValues } = props;

  const [addEducationPopup, setAddeducationPopup] = useState<boolean>(false);
  const [addExperiencePopup, setAddexperiencePopup] = useState<boolean>(false);
  const [userSubmittedValue, setSubmittedValue] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    education: "",
    experience: "",
    DOB: "",
    address: "",
    college: "",
  });

  useEffect(() => {
    if (initialValues) {
      setSubmittedValue(initialValues);
    }
  }, [initialValues])

  const onSubmit = (values: any) => {
    console.log(values);

    setUserList((prev: any) => ([...prev, { ...values }]));
  }

  const userformValidation = (values: any) => {
    const errors: any = {};

    if (!values.firstName) {
      errors.firstName = "First Name is required"
    }
    if (!values.lastName) {
      errors.lastName = "Last Name is required"
    }
    if (!values.email) {
      errors.email = "Email is required"
    }
    if (!values.phoneNumber) {
      errors.phoneNumber = "Phone number is required"
    }
    if (!values.DOB) {
      errors.DOB = "DOB is required"
    }
    // if (!values.education) {
    //   errors.education = "Education is required"
    // }
    // if (!values.experience) {
    //   errors.experience = "Experience is required"
    // }

    return errors;
  }

  return (
    <div className='user-form-container'>
      <Formik
        initialValues={userSubmittedValue}
        onSubmit={onSubmit}
        validate={userformValidation}
      >{({
        values,
        errors,
        handleChange,
        handleSubmit
      }) => {
        return (
          <Form onSubmit={handleSubmit} >
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              <div>
                <InputComponent label='First Name' name='firstName' errors={errors.firstName} value={values.firstName} onChange={handleChange} baseClassName='input-form' />
                <InputComponent label='Last Name' name='lastName' errors={errors.lastName} value={values.lastName} onChange={handleChange} baseClassName='input-form' />
                <InputComponent label='Email' name='email' errors={errors.email} value={values.email} onChange={handleChange} baseClassName='input-form' />
                <InputComponent label='Phone Number' name='phoneNumber' errors={errors.phoneNumber} value={values.phoneNumber} onChange={handleChange} baseClassName='input-form' />
                <InputComponent label='DOB' name='DOB' inputType='date' errors={errors.DOB} value={values.DOB} onChange={handleChange} baseClassName='input-form' />
                <InputTextAreaComponent label='Address' name='address' errors={errors.address} value={values.address} onChange={handleChange} baseClassName='input-form' />
              </div>
              <div style={{ paddingLeft: "4rem" }}>
                <InputComponent label='College name' name='college' errors={errors.college} value={values.college} onChange={handleChange} baseClassName='input-form' />
                
              </div>
            </div>
            <ModalPopup closeModalPopup={()=> setAddeducationPopup(!addEducationPopup)} openModal={addEducationPopup}>
              <Dropdown label='Education' addEduExpLabel='Education' name='education' errors={errors.education} value={values.education} onChange={handleChange} />
            </ModalPopup>
            <ModalPopup closeModalPopup={()=> setAddexperiencePopup(!addExperiencePopup)} openModal={addExperiencePopup}>
              <Dropdown label='Experience' addEduExpLabel='Experience' name='experience' errors={errors.experience} value={values.experience} onChange={handleChange} />
            </ModalPopup>
            <button onClick={()=> setAddeducationPopup(!addEducationPopup)}>Add Education</button>
            <button onClick={()=> setAddexperiencePopup(!addExperiencePopup)} style={{margin: '0 1rem'}}>add experience</button>
            <button type='submit' className='submit-button'>Submit</button>
          </Form>
        )
      }}
      </Formik>
    </div>
  )
}

export default UserForm