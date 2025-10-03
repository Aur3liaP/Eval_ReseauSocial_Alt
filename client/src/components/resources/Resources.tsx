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
import DeletingResourceSVG from "../../assets/svg/resources/DeletingSettingsSVG";
import SettingsResourceSVG from "../../assets/svg/resources/SettingsResourceSVG";
import RenameResourceSVG from "../../assets/svg/resources/RenameResourceSVG";
import DownloadResourceSVG from "../../assets/svg/resources/DownloadResourceSVG";
import SettingsMenuSVG from "../../assets/svg/resources/SettingsMenuSVG";

function Resources() {
  // Affichages ressources
  const [resources, setResources] = useState<Resource[]>(mockResources);
  const [currentFolder, setCurrentFolder] = useState<number | null>(null);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(
    null,
  );
  // Settings
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const settingsMenuRef = useRef<HTMLDivElement>(null);
  // Modales
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPropertiesModal, setShowPropertiesModal] = useState(false);
  // Renommer le titre via settings
  const [editingResourceId, setEditingResourceId] = useState<number | null>(
    null,
  );
  const [editingTitle, setEditingTitle] = useState("");

  const visibleResources = resources.filter(
    (r) => r.parent_id === currentFolder,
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
          r.id === resourceId ? { ...r, title: editingTitle.trim() } : r,
        ),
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
                    <SettingsMenuSVG />
                  </button>
                </div>

                {showSettingsMenu && selectedResource?.id === res.id && (
                  <div
                    ref={settingsMenuRef}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                  >
                    <button className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                      <DownloadResourceSVG />
                      Download
                    </button>
                    <button
                      onClick={() => startRenaming(res)}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <RenameResourceSVG />
                      Rename
                    </button>
                    <button
                      onClick={() => {
                        setShowPropertiesModal(true);
                        setShowSettingsMenu(false);
                      }}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <SettingsResourceSVG />
                      Properties
                    </button>
                    <button className="w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2">
                      <DeletingResourceSVG />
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
