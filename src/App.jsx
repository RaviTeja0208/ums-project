import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserList from "./components/UserLists.jsx";
import AddUser from "./pages/AddUser.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<AddUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;