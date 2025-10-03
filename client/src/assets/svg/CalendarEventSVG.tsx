type CalendarEventSVGProps = {
  color?: "black" | "green" | "red" | "blue" | string;
};

/**
 * CalendarEventSVG - Composant SVG d'un événement calendrier
 * @param {Object} props - Props du composant
 * @param {string} [props.color='black'] - Couleur du SVG (ex: 'green', 'red', 'blue')
 * @example
 * <CalendarEventSVG color="green" />
 */
export default function CalendarEventSVG({
  color = "black",
}: CalendarEventSVGProps) {
  const colorClass = color === "black" ? "text-black" : `text-${color}-600`;
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`lucide lucide-calendar w-4 h-4 ${colorClass}`}
      >
        <path d="M8 2v4"></path>
        <path d="M16 2v4"></path>
        <rect width="18" height="18" x="3" y="4" rx="2"></rect>
        <path d="M3 10h18"></path>
      </svg>
    </>
  );
}
