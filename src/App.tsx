import { useState } from "react"
import { UserForm } from "./components"

function App() {

  const [userList, setUserList] = useState<any[]>([]);

  const handleDelete = (deleteindex: number) => {
    const modifiedUserList = userList.filter((item: any, index: number) => index !== deleteindex);
    setUserList(modifiedUserList);
  }

  const renderUserList = (item: any, index: number) => {
    return (
      <tr key={index} className="list-element-container">
        <td>{item.firstName}</td>
        <td>{item.lastName}</td>
        <td>{item.email}</td>
        <td>{item.phoneNumber}</td>
        <td>{item.DOB}</td>
        <td>{item.education}</td>
        <td>{item.experience}</td>
        <td>
          <button>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
        </td>
      </tr>
    );
  }

  const tableList = ['first name', 'last name', 'email', 'phoneNumber', 'DOB', 'education', 'experience']

  return (
    <div className="base-container">
      <h1>Linkedin Form management</h1>
      <UserForm setUserList={setUserList} />

      <h2>SubmittedForm List</h2>
      <table>
        <thead>
          <tr>{tableList.map((item, index) => {
            return (
              <th style={{ textAlign: "left" }} key={index}>{item}</th>
            )
          })}</tr>
        </thead>
        <tbody>{userList.map(renderUserList)}</tbody>
      </table>
    </div>
  )
}

export default App
