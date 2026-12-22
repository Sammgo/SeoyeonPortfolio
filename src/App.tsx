import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Music from "./pages/Music";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/music" element={<Music />} />
      {/* Any unknown path lands back on the home page */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
