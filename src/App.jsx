import Header from "./component/header";
import Card from "./component/card";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import { useState } from "react";
import TodoContainer from "./component/TodoContainer";
function App() {
  const [user, setUser] = useState(
    [
      {
        username: "john",
        password: "123"
      }
    ]
  );
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login user={user} setUser={setUser} />} />
          <Route path="/" element={<Signup user={user} setUser={setUser} />} />
          <Route path="/landing" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
