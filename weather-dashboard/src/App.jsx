import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Search from "./pages/Search";
import WeatherDetails from "./pages/WeatherDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/search" element={<Search />} />

        <Route
          path="/weather/:city"
          element={<WeatherDetails />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;