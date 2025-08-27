import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Features from "./Pages/Features";
import Home from "./Pages/Home";
import Social from "./Pages/Social";
import Pricing from "./Pages/Pricing";
import Businesses from "./Pages/Business";
import SignUp from "./Pages/SignUp";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/social" element={<Social />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/business" element={<Businesses />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
