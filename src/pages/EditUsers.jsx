import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById, updateUser } from "../services/userService";
import UserForm from "../components/UserForm";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const res = await getUserById(id);
    setUser(res.data);
  };

  const handleUpdate = async (updatedUser) => {
    await updateUser(id, updatedUser);
    navigate("/");
  };

  return (
    <>
      <h2>Edit User</h2>
      {user && <UserForm initialData={user} onSubmit={handleUpdate} />}
    </>
  );
}

export default EditUser;