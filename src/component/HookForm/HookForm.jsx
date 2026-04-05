import React from "react";
import useInputField from "../hooks/useInputField";

const HookForm = () => {
  const [name, nameOnChange] = useInputField("");
  const [email, emailOnChange] = useInputField("");
  const [password, passwordOnChange] = useInputField("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submit");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          defaultValue={name}
          type="text"
          onChange={nameOnChange}
          placeholder="Name"
        />
        <br />
        <input
          defaultValue={email}
          type="email"
          name=""
          onChange={emailOnChange}
          placeholder="Your Email"
        />
        <br />
        <input
          defaultValue={password}
          type="password"
          name=""
          onChange={passwordOnChange}
          placeholder="Password"
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookForm;
