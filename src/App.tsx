import { BrowserRouter, Routes, Route } from "react-router-dom";
import MobilePage from "./pages/MobilePage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/mobile" element={<MobilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;