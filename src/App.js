import {Routes, Route} from "react-router-dom";

import Home from "./components/Home";
import Doctor from "./components/Doctor";
import Navbar from "./components/Navbar";

import './App.css';

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:id" element={<Doctor />} />
    </Routes>
    </>
  );
}

export default App;
