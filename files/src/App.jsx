import React from "react";
import { useState } from "react";

const App = () => {
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    age: "",
    contact: "",
    imageUrl: "",
  });

  const [users, setUsers] = useState([]);

  const [updateIndex, setUpdateIndex] = useState("");

  const [buttonSt, setButtonSt] = useState("Add");

  const handleChange = (e) => {
    const name = e.target.id;
    const value = e.target.value;

    setUserInput((currInput) => {
      return {
        ...currInput,
        [name]: value,
      };
    });
  };

  
  function handleClick(event) {
    event.preventDefault();

    if (
      !userInput.name ||
      !userInput.age ||
      !userInput.email ||
      !userInput.contact ||
      !userInput.imageUrl
    ) {
      alert("please enter all inputs");
      return;
    }

    setUsers((currUsers) => {
      return [...currUsers, userInput];
    });
    setUserInput({
      name: "",
      email: "",
      age: "",
      contact: "",
      imageUrl: "",
    });
  }

  console.log("users", users);

  
  return (
    <div>
      <form>
        <input
          type="text"
          id="name"
          placeholder="Name"
          required
          value={userInput.name}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          id="email"
          type="email"
          placeholder="Email"
          value={userInput.email}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          id="age"
          type="number"
          placeholder="Age"
          value={userInput.age}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          id="contact"
          type="number"
          placeholder="Contact"
          value={userInput.contact}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          id="imageUrl"
          type="url"
          placeholder="Image url"
          value={userInput.imageUrl}
          onChange={handleChange}
        />
        <br />
        <br />
        <button
          id="add"
          onClick={buttonSt === "Add" ? handleClick : updateUser}
        >
          {buttonSt} Info
        </button>
      </form>
    </div>
  );
};

export default App;
