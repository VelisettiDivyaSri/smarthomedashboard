import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import LivingRoom from "./LivingRoom";
import Bedroom from "./Bedroom";
import Kitchen from "./Kitchen";
import Balcony from "./Balcony";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/livingroom" element={<LivingRoom />} />
        <Route path="/bedroom" element={<Bedroom />} />
        <Route path="/kitchen" element={<Kitchen />} />
        <Route path="/balcony" element={<Balcony />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;