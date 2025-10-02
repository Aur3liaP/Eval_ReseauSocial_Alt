import type { Resource } from "../../models/ResourceModel";
import { mockResources } from "../../lib/mockResources";
import { useEffect, useRef, useState } from "react";
import ArrowResourceSVG from "../../assets/svg/ChevronSVG";
import PublicResourceSVG from "../../assets/svg/resources/PublicResourceSVG";
import PrivateResourceSVG from "../../assets/svg/resources/PrivateResourceSVG";
import FolderResourceSVG from "../../assets/svg/resources/FolderResourceSVG";
import FileResourceSVG from "../../assets/svg/resources/FileResourceSVG";
import BackArrowSVG from "../../assets/svg/resources/BackArrowSVG";
import AddResourceSVG from "../../assets/svg/resources/AddResourceSVG";
import ModaleCreateNewResource from "./ModaleCreateNewResource";
import ModaleFileProperties from "./ModaleFileProperties";

function Resources() {
  // Affichages ressources
  const [resources, setResources] = useState<Resource[]>(mockResources);
  const [currentFolder, setCurrentFolder] = useState<number | null>(null);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(
    null
  );
  // Settings
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const settingsMenuRef = useRef<HTMLDivElement>(null);
  // Modales
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPropertiesModal, setShowPropertiesModal] = useState(false);
  // Renommer le titre via settings
  const [editingResourceId, setEditingResourceId] = useState<number | null>(
    null
  );
  const [editingTitle, setEditingTitle] = useState("");

  const visibleResources = resources.filter(
    (r) => r.parent_id === currentFolder
  );

  const goBack = () => {
    if (currentFolder === null) return;
    const parent =
      resources.find((r) => r.id === currentFolder)?.parent_id ?? null;
    setCurrentFolder(parent);
  };

  const getBreadcrumbs = () => {
    const crumbs: Resource[] = [];
    let folderId = currentFolder;
    while (folderId !== null) {
      const folder = resources.find((r) => r.id === folderId);
      if (folder) {
        crumbs.unshift(folder);
        folderId = folder.parent_id;
      } else {
        break;
      }
    }
    return crumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  const toggleSettingsMenu = (resource: Resource) => {
    setSelectedResource(resource);
    setShowSettingsMenu((prev) => !prev);
  };

  // Renommer titre

  const startRenaming = (resource: Resource) => {
    setEditingResourceId(resource.id);
    setEditingTitle(resource.title);
    setShowSettingsMenu(false);
  };

  const saveRename = (resourceId: number) => {
    if (editingTitle.trim()) {
      setResources((prev) =>
        prev.map((r) =>
          r.id === resourceId ? { ...r, title: editingTitle.trim() } : r
        )
      );
    }
    setEditingResourceId(null);
    setEditingTitle("");
  };

  const cancelRename = () => {
    setEditingResourceId(null);
    setEditingTitle("");
  };

  // fermer menu settings :
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(event.target as Node) &&
        showSettingsMenu
      ) {
        setShowSettingsMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSettingsMenu]);

  return (
    <>
      <div className="flex gap-6">
        {/* --Sidebar-- */}

        <div className="w-64 bg-white rounded-lg shadow">
          <div className="p-4 border-b border-gray-200">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center justify-center w-full text-sm gap-2 px-4 py-2 font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
            >
              <AddResourceSVG />
              New Resource
            </button>
          </div>

          <div className="p-2 border-b border-gray-200">
            <button
              onClick={goBack}
              disabled={currentFolder === null}
              className={`flex items-center gap-2 w-full px-3 py-2 rounded ${
                currentFolder === null
                  ? "text-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-50"
              }`}
            >
              <BackArrowSVG />
              <p>Back</p>
            </button>
          </div>

          <div className="p-2">
            {visibleResources.map((res) => (
              <div
                key={res.id}
                onClick={() => {
                  if (res.resource_type === "FOLDER") {
                    setCurrentFolder(res.id);
                  } else {
                    setSelectedResource(res);
                  }
                }}
                className="relative flex items-center justify-between p-2 rounded hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2 flex-1">
                  {res.resource_type === "FOLDER" ? (
                    <FolderResourceSVG />
                  ) : (
                    <FileResourceSVG />
                  )}
                  <p className="text-sm text-gray-700">{res.title}</p>
                </div>
                <div className="flex items-center gap-1">
                  {res.is_public ? (
                    <PublicResourceSVG />
                  ) : (
                    <PrivateResourceSVG />
                  )}
                  {res.resource_type === "FOLDER" && <ArrowResourceSVG />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --Main content-- */}

        <div className="flex-1 bg-white rounded-lg shadow">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <p
                onClick={() => setCurrentFolder(null)}
                className="hover:text-gray-900 cursor-pointer"
              >
                Home
              </p>
              {breadcrumbs.map((crumb) => (
                <span key={crumb.id} className="flex items-center gap-2">
                  <ArrowResourceSVG />
                  <p
                    onClick={() => setCurrentFolder(crumb.id)}
                    className="hover:text-gray-900 cursor-pointer"
                  >
                    {crumb.title}
                  </p>
                </span>
              ))}
            </div>
          </div>

          {/* --Content-- */}

          <div className="divide-y divide-gray-200">
            {visibleResources.map((res) => (
              <div
                key={res.id}
                className="relative flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileResourceSVG />
                  <div>
                    {editingResourceId === res.id ? (
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onBlur={() => saveRename(res.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveRename(res.id);
                          if (e.key === "Escape") cancelRename();
                        }}
                        autoFocus
                        className="text-sm font-medium text-gray-700 px-2 py-1 border border-blue-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-sm font-medium text-gray-700">
                        {res.title}
                      </p>
                    )}
                    <p className="text-xs text-gray-500">
                      Modified {new Date(res.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {res.is_public ? (
                    <PublicResourceSVG />
                  ) : (
                    <PrivateResourceSVG />
                  )}
                  <p className="text-sm text-gray-500">
                    {(res.size / 1024).toFixed(1)} KB
                  </p>
                  {/* Settings */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSettingsMenu(res);
                    }}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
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
                      className="lucide lucide-more-vertical w-4 h-4 text-gray-400"
                    >
                      <circle cx="12" cy="12" r="1"></circle>
                      <circle cx="12" cy="5" r="1"></circle>
                      <circle cx="12" cy="19" r="1"></circle>
                    </svg>
                  </button>
                </div>

                {showSettingsMenu && selectedResource?.id === res.id && (
                  <div
                    ref={settingsMenuRef}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                  >
                    <button className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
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
                        className="lucide lucide-download w-4 h-4"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" x2="12" y1="15" y2="3"></line>
                      </svg>
                      Download
                    </button>
                    <button
                      onClick={() => startRenaming(res)}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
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
                        className="lucide lucide-square-pen w-4 h-4"
                      >
                        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"></path>
                      </svg>
                      Rename
                    </button>
                    <button
                      onClick={() => {
                        setShowPropertiesModal(true);
                        setShowSettingsMenu(false);
                      }}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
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
                        className="lucide lucide-settings w-4 h-4"
                      >
                        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      Properties
                    </button>
                    <button className="w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2">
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
                        className="lucide lucide-trash2 w-4 h-4"
                      >
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                        <line x1="10" x2="10" y1="11" y2="17"></line>
                        <line x1="14" x2="14" y1="11" y2="17"></line>
                      </svg>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modales */}
      {showCreateModal && (
        <ModaleCreateNewResource onClose={() => setShowCreateModal(false)} />
      )}
      {showPropertiesModal && selectedResource && (
        <ModaleFileProperties
          resource={selectedResource}
          onClose={() => setShowPropertiesModal(false)}
        />
      )}
    </>
  );
}

export default Resources;
