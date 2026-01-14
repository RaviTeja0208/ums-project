import { useState } from "react";

function UserForm({ onSubmit, initialData = {} }) {
  const [user, setUser] = useState({
    name: initialData.name || "",
    email: initialData.email || ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(user);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={user.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={user.email} onChange={handleChange} required />
      <button type="submit">Save</button>
    </form>
  );
}

export default UserForm;