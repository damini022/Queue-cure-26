import { Routes, Route } from "react-router-dom";
import Receptionist from "./pages/Receptionist";
import Patient from "./pages/Patient";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Receptionist />} />
      <Route path="/patient" element={<Patient />} />
    </Routes>
  );
}

export default App;