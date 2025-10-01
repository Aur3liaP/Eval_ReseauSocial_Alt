import { useState } from "react";

export default function ModaleFileProperties() {
  const [visibility, setVisibility] = useState<"private" | "public">("private");

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96">
          <h3 className="text-lg font-semibold mb-4">File Properties</h3>
          <div className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Visibility
              </label>
              <div className="mt-2 space-x-4">
                <button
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
                  onClick={() => setVisibility("private")}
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
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea className="mt-1 w-full px-3 py-2 border rounded">
                Main document
              </textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Author
              </label>
              <input
                type="text"
                className="mt-1 w-full px-3 py-2 border rounded"
                value="Alice Johnson"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">
              Cancel
            </button>
            <button className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
