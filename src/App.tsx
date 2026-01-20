import { useState } from "react";
import MainContent from "./components/MainContent";
import SideBar from "./components/SideBar";

export default function App() {
  const [selectedShowId, setSelectedShowId] = useState<string | undefined>();
  console.log(selectedShowId);

  return (
    <div className="flex gap-3 text-white max-w-full">
      <div className="w-1/3">
        <SideBar setShowId={setSelectedShowId} />
      </div>
      <div className="w-full">
        <MainContent showId={selectedShowId} />
      </div>
    </div>
  );
}
