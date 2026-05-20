import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Employee from "./pages/Employee";
import Candidate from "./pages/Candidate";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/candidate" element={<Candidate />} />
      </Route>
    </Routes>
  );
}
