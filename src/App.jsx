import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Causes from "./pages/Causes";
import Contacts from "./pages/Contacts";
import Donate from "./pages/Donate";
import News from "./pages/News";
import Pages from "./pages/Pages";
import "./styles.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/causes" element={<Causes />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/donate" element={<Donate />} />
      <Route path="/news" element={<News />} />
      <Route path="/pages" element={<Pages />} />
    </Routes>
  );
}

export default App;
