import "./App.css";
import { useState } from "react";
import {} from "@chakra-ui/react";
import Calendar from "./components/calendar/Calendar";
import SideMenu from "./components/ui/SideMenu";
import DetailMenu from "./components/DetailMenu";

function App() {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isDetailMenuOpen, setIsDetailMenuOpen] = useState(false);

  const showSideMenu = () => {
    setIsSideMenuOpen(!isSideMenuOpen);
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setIsDetailMenuOpen(true);
  };

  return (
    <>
      <SideMenu isSideMenuOpen={isSideMenuOpen} showSideMenu={showSideMenu} />
      <Calendar onDateSelect={handleDateSelect} />
      <DetailMenu
        isDetailMenuOpen={isDetailMenuOpen}
        selectedDate={selectedDate}
        onClose={() => setIsDetailMenuOpen(false)}
      />
    </>
  );
}

export default App;
