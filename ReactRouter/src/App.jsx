import "./App.css";
import { Routes, Route, Navigate } from "react-router";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";
import Nav from "./Components/Nav";
import Fejl404Page from "./Pages/Fejl404Page";

function App() {
  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/About" element={<AboutPage />} />
          <Route path="/Contact" element={<ContactPage />} />
          <Route path="fejl" element={<Fejl404Page />} />
          <Route path="*" element={<Navigate to="/fejl" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
