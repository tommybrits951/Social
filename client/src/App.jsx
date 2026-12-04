import { Route, Routes } from "react-router";
import Public from "./layouts/Public";
import Private from "./layouts/Private";
import Dashboard from "./layouts/Dashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import PhotoUpload from "./pages/PhotoUpload";
function App() {
  return (
    <Routes>
      <Route element={<Private />} path="/">
        <Route element={<Dashboard />} index />
        <Route element={<Profile />} path="profile/:id" />

        <Route element={<PhotoUpload key="photo" />} path="upload" />
        <Route element={<PhotoUpload key="profile" isProfile />} path="upload/profile" />
      </Route>
      <Route element={<Public />} path="public">
        <Route element={<Register />} path="register" />
        <Route element={<Login />} path="login" />
      </Route>
    </Routes>
  );
}

export default App;
