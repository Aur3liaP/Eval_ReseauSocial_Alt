
type FileResourceSVGProps = {
  color?: 'black' | 'green' | 'red' | 'blue' | string;
};

/**
 * FileResourceSVG - Composant SVG d'un fichier
 * @param {Object} props - Props du composant
 * @param {string} [props.color='black'] - Couleur du SVG (ex: 'green', 'red', 'blue')
 * @example
 * <FileResourceSVG color="green" />
 */

export default function FileResourceSVG({color = "black"}: FileResourceSVGProps) {
  const colorClass = color === 'black' ? 'text-black' : `text-${color}-600`;
  return (
    <>
      
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        className={`lucide lucide-file w-4 h-4 ${colorClass}`}
      >
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
        <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
      </svg>
      
    </>
  );
}
