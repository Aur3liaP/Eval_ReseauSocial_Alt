import { useState } from "react";
import CalendarEventSVG from "../../assets/svg/events/CalendarEventSVG";
import ClockEventSVG from "../../assets/svg/events/ClockEventSVG";
import LinkEventSVG from "../../assets/svg/events/LinkEventSVG";
import LocalisationEventSVG from "../../assets/svg/events/LocalisationEventSVG";
import PeopleEventSVG from "../../assets/svg/events/PeopleEventSVG";
import FileResourceSVG from "../../assets/svg/resources/FileResourceSVG";
import ModaleRsvp from "./ModaleRsvp";
import ModaleCreateEvent from "./ModaleCreateEvent";

function Events() {

  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <>
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">Events</h1>
        <button onClick={() => setShowCreateModal(true)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
          Create Event
        </button>
      </div>

      <div className="space-y-4">

        {/* 1er event */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Team Building Workshop
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <CalendarEventSVG/>
                  <span className="text-sm">2024-12-15</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <ClockEventSVG/>
                  <span className="text-sm">14:00 - 17:00</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <LocalisationEventSVG/>
                  <span className="text-sm">Conference Room A</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <PeopleEventSVG/>
                  <span className="text-sm">22/30 participants</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Annual team building event
              </p>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Resources</p>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                    <FileResourceSVG/>
                    <span>Workshop Materials.pdf</span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                    <FileResourceSVG/>
                    <span>Schedule.docx</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="ml-6">
              <button onClick={() => setShowRsvpModal(true)} className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
                RSVP
              </button>
            </div>
          </div>
        </div>

        {/* 2ème */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Project Review Meeting
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <CalendarEventSVG/>
                  <span className="text-sm">2024-12-10</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <ClockEventSVG/>
                  <span className="text-sm">10:00 - 11:30</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <LinkEventSVG/>
                  <span className="text-sm">https://meet.company.com/review</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <PeopleEventSVG/>
                  <span className="text-sm">8/15 participants</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">Q4 project review</p>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Resources</p>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                    <FileResourceSVG/>
                    <span>Project Report.pdf</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="ml-6">
              <button onClick={() => setShowRsvpModal(true)} className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
                RSVP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    {/* Modales */}
          {showCreateModal && (
            <ModaleCreateEvent onClose={() => setShowCreateModal(false)} />
          )}
         {showRsvpModal && (
            <ModaleRsvp onClose={() => setShowRsvpModal(false)} />
          )}
    </>
  );
}

export default Events;
