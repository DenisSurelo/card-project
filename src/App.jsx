import React from "react";
import events from "./upcoming-events.json";
import PageBoard from "./components/PageBoard";
import { FaCalendarAlt } from "react-icons/fa";

function App() {
  return (
    <div>
      <h1 className="h1-main">24th Core Worlds Coalition Conference</h1>
      <PageBoard events={events} icon={<FaCalendarAlt />} />
    </div>
  );
}

export default App;