import { addUser } from "../services/userService.jsx";
import UserForm from "../components/UserForm.jsx";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();

  const handleAdd = async (user) => {
    await addUser(user);
    navigate("/");
  };

  return (
    <>
      <h2>Add User</h2>
      <UserForm onSubmit={handleAdd} />
    </>
  );
}

export default AddUser;