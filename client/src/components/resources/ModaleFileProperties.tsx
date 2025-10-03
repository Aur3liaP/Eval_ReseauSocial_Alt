import { useEffect, useState } from "react";
import type { Resource } from "../../models/ResourceModel";

interface ModaleFilePropertiesProps {
  resource: Resource;
  onClose: () => void;
  // onSave: (updatedResource: Resource) => void;
}

/**
 * ModaleFileProperties - Modale permettant d'afficher et modifier les propriétés d'un fichier/ressource.
 * @param {Object} props - Props du composant
 * @param {Resource} props.resource - La ressource dont on souhaite afficher/éditer les propriétés.
 * @param {() => void} props.onClose - Callback appelé lorsque l'utilisateur ferme la modale.
 * @example
 * <ModaleFileProperties
 *   resource={selectedResource}
 *   onClose={() => setShowFileProperties(false)}
 * />
 */

export default function ModaleFileProperties({
  resource,
  onClose,
}: ModaleFilePropertiesProps) {
  const [visibility, setVisibility] = useState<"private" | "public">(
    resource.is_public === 1 ? "public" : "private",
  );

  const [author, setAuthor] = useState(resource.creator_id.toString());
  const [description, setDescription] = useState(resource.description);

  useEffect(() => {
    setVisibility(resource.is_public === 1 ? "public" : "private");
    setDescription(resource.description);
    setAuthor(resource.creator_id.toString());
  }, [resource]);

  console.log(resource);

  const saveProperties = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving changes:", {
      id: resource.id,
      author,
      description,
      is_public: visibility === "public" ? 1 : 0,
    });
    // TODO : envoyer au back
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-99">
        <div className="bg-white rounded-lg p-6 w-96">
          <h3 className="text-lg font-semibold mb-4">File Properties</h3>
          <form onSubmit={saveProperties} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Visibility
              </label>
              <div className="mt-2 space-x-4">
                <button
                  type="button"
                  onClick={() => setVisibility("private")}
                  className={`px-3 py-2 rounded ${
                    visibility === "private"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  Private
                </button>
                <button
                  type="button"
                  onClick={() => setVisibility("public")}
                  className={`px-3 py-2 rounded ${
                    visibility === "public"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  Public
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label
                htmlFor="author"
                className="block text-sm font-medium text-gray-700"
              >
                Author
              </label>
              <input
                id="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                type="text"
                //en readOnly en attendant de trouver pour le nom de l'auteur
                readOnly
                className="mt-1 w-full px-3 py-2 border rounded"
              />
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={onClose}
                type="button"
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
