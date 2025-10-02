import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Events from "./components/events/Events";
import Resources from "./components/resources/Resources";
import Notifications from "./components/notifications/Notifications";
import { NotificationProvider } from "./contexts/notifications/NotificationProvider";
import { EventProvider } from "./contexts/events/EventProvider";

function App() {
  const [activeTab, setActiveTab] = useState<
    "events" | "resources" | "notifications"
  >("resources");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="container mx-auto p-6">
        {activeTab === "resources" && <Resources />}
        
        <EventProvider>
        {activeTab === "events" && <Events />}
        </EventProvider>

        <NotificationProvider>
          {activeTab === "notifications" && <Notifications />}
        </NotificationProvider>
      </div>
    </div>
  );
}

export default App;
