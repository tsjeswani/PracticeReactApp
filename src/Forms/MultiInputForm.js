import React, { useState } from "react";

const MultiInputForm = () => {
  var [person, setPerson] = useState({
    uname: "",
    upass: "",
    uemail: "",
    uage: "",
  });
  var [people, setPeople] = useState([]);

  var changeData = (event) => {
    var key = event.target.id;
    var value = event.target.value;
    setPerson({ ...person, [key]: value });
  };

  var handleSubmit = (event) => {
    event.preventDefault();
    if (person.uname && person.uemail && person.upass && person.uage) {
      setPeople((p) => [...p, person]);
    }
    setPerson({ uname: "", upass: "", uemail: "", uage: "" });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input type="text" id="uname" onChange={changeData} /><br />

        <label>User Password</label>
        <input type="password" id="upass" onChange={changeData} /><br />

        <label>UserEmail</label>
        <input type="email" id="uemail" onChange={changeData} /><br />

        <label>UserAge</label>
        <input type="number" id="uage" onChange={changeData} /><br />

        <input type="submit" value="Submit" />
      </form>

      <h3>
        {person.uname}----{person.upass}----{person.uemail}----{person.uage}
      </h3>

      {people.map((p, index) => (
        <div key={index}>
          <h2>
            {p.uname}---{p.upass}---{p.uemail}---{p.uage}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default MultiInputForm;
