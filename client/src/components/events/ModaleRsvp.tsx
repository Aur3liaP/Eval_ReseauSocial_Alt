import { useState, useEffect } from "react";
import { useEvents } from "../../hooks/useEvent";

interface ModaleRsvpProps {
  onClose: () => void;
  eventId: number;
  eventTitle: string;
  onRsvp: (
    eventId: number,
    status: "attending" | "maybe" | "declined",
    notes?: string,
  ) => void;
  userId: number;
}

/**
 * ModaleRsvp - Modale permettant à un utilisateur de répondre à un événement (RSVP).
 * @param {Object} props - Props du composant
 * @param {() => void} props.onClose - Callback appelé quand l'utilisateur ferme la modale.
 * @param {number} props.eventId - ID de l'événement concerné.
 * @param {string} props.eventTitle - Titre de l'événement (affiché dans la modale).
 * @param {(eventId: number, status: "attending" | "maybe" | "declined", notes?: string) => Promise<void>} props.onRsvp - Callback appelé lors de la soumission de la réponse.
 * @param {number} props.userId - ID de l'utilisateur qui répond.
 * @example
 * <ModaleRsvp
 *   onClose={() => setShowRsvpModal(false)}
 *   eventId={12}
 *   eventTitle="Atelier React"
 *   userId={1}
 *   onRsvp={async (eventId, status, notes) => {
 *     console.log(`User responded ${status} to event ${eventId}`, notes);
 *   }}
 * />
 */

export default function ModaleRsvp({
  onClose,
  eventId,
  eventTitle,
  onRsvp,
  userId,
}: ModaleRsvpProps) {
  const { getRsvp } = useEvents();

  const [name, setName] = useState("User Name");
  const [email, setEmail] = useState("user@example.com");
  const [notes, setNotes] = useState("");
  const [selectedRsvpStatus, setSelectedRsvpStatus] = useState<
    "attending" | "maybe" | "declined"
  >("maybe");

  useEffect(() => {
    const fetchRsvp = async () => {
      const rsvp = await getRsvp(eventId, userId);
      if (rsvp) {
        setNotes(rsvp.notes || "");
        setSelectedRsvpStatus(rsvp.status);
        setName(rsvp.user_name || "User Name");
        setEmail(rsvp.user_email || "user@example.com");
      }
    };
    fetchRsvp();
  }, [eventId, userId, getRsvp]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRsvp(eventId, selectedRsvpStatus, notes);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[500px]">
        <h3 className="text-lg font-semibold mb-4">RSVP for {eventTitle}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-200 rounded"
              value={name}
              readOnly
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-gray-200 rounded"
              value={email}
              readOnly
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Status
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setSelectedRsvpStatus("attending")}
                className={`flex items-center gap-2 px-4 py-2 rounded transition-colors duration-200 ${
                  selectedRsvpStatus === "attending"
                    ? "bg-green-100 text-green-800 border-green-200 border"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Attending
              </button>
              <button
                type="button"
                onClick={() => setSelectedRsvpStatus("maybe")}
                className={`flex items-center gap-2 px-4 py-2 rounded transition-colors duration-200 ${
                  selectedRsvpStatus === "maybe"
                    ? "bg-yellow-100 text-yellow-800 border-yellow-200 border"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Maybe
              </button>
              <button
                type="button"
                onClick={() => setSelectedRsvpStatus("declined")}
                className={`flex items-center gap-2 px-4 py-2 rounded transition-colors duration-200 ${
                  selectedRsvpStatus === "declined"
                    ? "bg-red-100 text-red-800 border-red-200 border"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Declined
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (Optional)
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm text-white bg-green-600 rounded hover:bg-green-700"
            >
              Confirm RSVP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
