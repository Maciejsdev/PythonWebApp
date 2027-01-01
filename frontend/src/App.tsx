import { Route, Routes } from "react-router-dom";
import { CarList } from "@/components/CarList";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import CarDetailsPage from "@/pages/CarDetailsPage";

function App() {
  return (
    <>
      <LanguageSwitcher />
      <Routes>
        <Route path="/" element={<CarList />} />
        <Route path="/cars/:id" element={<CarDetailsPage />} />
      </Routes>
    </>
  );
}

export default App;
