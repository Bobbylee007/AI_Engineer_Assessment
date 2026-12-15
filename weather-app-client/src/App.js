import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/context";

// pags
import "./index.css";
import Home from "./page/Home";
import Forecase from "./page/Forecase";
import Location from "./page/Location";
import Error from "./page/Error";

function App() {
  return (
    <AppProvider>
    <Router>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/forecase" element={<Forecase />} />
          <Route exact path="/location" element={<Location />} />
          <Route exact path="*" element={<Error />} />
        </Routes>
      </Router>
    </AppProvider>
  
  );
}

export default App;
