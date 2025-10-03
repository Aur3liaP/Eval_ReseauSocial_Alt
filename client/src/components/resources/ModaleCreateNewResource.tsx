import { useState } from "react";

interface ModaleCreateNewResourceProps {
  onClose: () => void; 
}

/**
 * ModaleCreateNewResource - Modale permettant de créer une nouvelle ressource (dossier ou fichier).
 * @param {Object} props - Props du composant
 * @param {() => void} props.onClose - Callback appelé lorsque l'utilisateur ferme la modale.
 * @example
 * <ModaleCreateNewResource
 *   onClose={() => setShowNewResourceModal(false)}
 * />
 */

export default function ModaleCreateNewResource({onClose} : ModaleCreateNewResourceProps) {
  const [type, setType] = useState<"folder" | "file">("folder");
  const [visibility, setVisibility] = useState<"private" | "public">("private");

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96">
          <h3 className="text-lg font-semibold mb-4">Create New Resource</h3>
          <form className="space-y-4">
            
            {/* --Type-- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resource Type
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setType("folder")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    type === "folder"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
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
                    className="lucide lucide-folder w-4 h-4"
                  >
                    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path>
                  </svg>
                  Folder
                </button>
                <button
                  type="button"
                  onClick={() => setType("file")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    type === "file"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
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
                    className="lucide lucide-file w-4 h-4"
                  >
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                    <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                  </svg>
                  File
                </button>
              </div>
            </div>

            {/* --Name-- */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={`${type === "folder"
                    ? "Enter folder name"
                    : "Enter file name"
                    }`}
                value=""
              />
            </div>

            {/* --Visibility-- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Visibility
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setVisibility("private")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    visibility === "private"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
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
                    className="lucide lucide-lock w-4 h-4"
                  >
                    <rect
                      width="18"
                      height="11"
                      x="3"
                      y="11"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  Private
                </button>
                <button
                  type="button"
                  onClick={() => setVisibility("public")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    visibility === "public"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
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
                    className="lucide lucide-globe w-4 h-4"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                  Public
                </button>
              </div>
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
                className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
