import { ThemeProvider } from "./theme/ThemeProvider";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
// import Contact from "./pages/Contact";
import GamePage from "./pages/GamePage";
import { games } from "./config/games";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {/* <Route path="/contact" element={<Contact />} /> */}
          {games.map((config) => (
            <Route
              key={config.slug}
              path={`/${config.slug}`}
              element={<GamePage key={config.slug} config={config} />}
            />
          ))}
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
