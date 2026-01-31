import { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Icon from "@mdi/react";
import * as mdiIcons from "@mdi/js";

export default function FuturisticSidebar({ isOpen, onClose }) {
  const { auth, menus } = usePage().props; // menus dari backend
  const user = auth?.user;

  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [nextState, setNextState] = useState({ menu: null, submenu: null });

  useEffect(() => {
    setActiveSubmenu(null);
  }, [activeMenu]);

  const handleTransition = (menu = null, submenu = null) => {
    setAnimating(true);
    setNextState({ menu, submenu });
    setTimeout(() => {
      setActiveMenu(menu);
      setActiveSubmenu(submenu);
      setAnimating(false);
    }, 300);
  };

  const handleClose = () => onClose();

  const handleBack = () => {
    if (activeSubmenu) {
      handleTransition(activeMenu, null);
    } else if (activeMenu) {
      handleTransition(null, null);
    }
  };

  // Helper untuk ambil icon aman dari DB
  const getIconPath = (iconName) => {
    if (!iconName) return mdiIcons.mdiHelpCircleOutline;
    const key = iconName.trim();
    return mdiIcons[key] || mdiIcons.mdiHelpCircleOutline;
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
      {/* Glassy Overlay */}
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-black/20 backdrop-blur-lg transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Floating Panel */}
      <div
        className={`
          absolute top-5 left-1/2 -translate-x-1/2
          w-[90%] max-w-[1008px] h-[90vh] max-h-[90vh]
          bg-white/70 backdrop-blur-xl
          rounded-[32px]
          shadow-[0_20px_40px_rgba(0,0,0,0.2)]
          flex flex-col
          origin-top
          transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${isOpen ? "opacity-100 translate-y-0 scale-y-100" : "opacity-0 -translate-y-6 scale-y-[0.96]"}
        `}
      >
        {/* Header */}
        {user && (
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md rounded-t-[32px] shadow-md h-10 flex items-center justify-center relative px-4">
            {(activeMenu || activeSubmenu) && (
              <button
                onClick={handleBack}
                className="absolute left-4 h-7 w-7 rounded-full bg-orange-100 hover:bg-orange-200 flex items-center justify-center transition"
              >
                <Icon path={mdiIcons.mdiArrowLeft} size={0.8} className="text-orange-600" />
              </button>
            )}

            <div className="h-7 w-7 rounded-full bg-blue-100 flex items-center justify-center">
              <Icon path={mdiIcons.mdiAccountCircleOutline} size={2} className="text-blue-600" />
            </div>

            <button
              onClick={handleClose}
              className="absolute right-4 h-7 w-7 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition"
            >
              <Icon path={mdiIcons.mdiClose} size={0.8} className="text-red-600" />
            </button>
          </div>
        )}

        {/* Scroll Area */}
        <div className="flex-1 overflow-auto px-4 py-4">
          {/* Menu Utama */}
          {!activeMenu && (
            <div
              className={`grid gap-3 place-content-start transition-all duration-300 ${
                animating ? "opacity-0 -translate-x-6" : "opacity-100 translate-x-0"
              }`}
              style={{
                gridAutoFlow: "row",
                gridTemplateColumns: "repeat(7, 129px)",
                gridAutoRows: "129px",
              }}
            >
              {menus.map((menu, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (menu.expandable === false) {
                    // langsung redirect ke route
                    if (menu.route) {
                      window.location.href = menu.route;
                    }
                  } else {
                    handleTransition(menu, null);
                  }
                }}
                className="w-[129px] h-[129px] flex flex-col items-center justify-center gap-2 rounded-xl bg-white/80 backdrop-blur-md shadow hover:scale-105 transition font-medium"
              >
                <Icon path={getIconPath(menu.icon)} size={1.5} />
                <span className="text-sm text-center">{menu.name}</span>
              </button>
            ))}
            </div>
          )}

          {/* Submenu */}
          {activeMenu && !activeSubmenu && (
            <div
              className={`grid gap-3 place-content-start transition-all duration-300 ${
                animating ? "opacity-0 translate-x-6" : "opacity-100 translate-x-0"
              }`}
              style={{
                gridAutoFlow: "row",
                gridTemplateColumns: "repeat(7, 129px)",
                gridAutoRows: "129px",
              }}
            >
              {activeMenu.submenus.map((sub, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (sub.expandable === false) {
                      if (sub.route) window.location.href = sub.route;
                    } else {
                      handleTransition(activeMenu, sub);
                    }
                  }}
                  className="w-[129px] h-[129px] flex flex-col items-center justify-center gap-2 rounded-xl bg-white/80 backdrop-blur-md shadow hover:scale-105 transition font-medium"
                >
                  <Icon path={getIconPath(sub.icon)} size={1.5} />
                  <span className="text-sm text-center">{sub.name}</span>
                </button>
              ))}
            </div>
          )}

          {/* Child Submenu */}
          {activeSubmenu && activeSubmenu.children && (
            // <>
            // {console.log("Rendering Child Submenu:", activeSubmenu)}
            <div
              className={`grid gap-3 place-content-start transition-all duration-300 ${
                animating ? "opacity-0 translate-x-6" : "opacity-100 translate-x-0"
              }`}
              style={{
                gridAutoFlow: "row",
                gridTemplateColumns: "repeat(7, 120px)",
                gridAutoRows: "120px",
              }}
            >
              {activeSubmenu.children.map((child, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (child.expandable == false) {
                      if (child.route) window.location.href = child.route;
                    }
                  }}
                  className="w-[120px] h-[120px] flex flex-col items-center justify-center gap-1 rounded-xl
                            bg-white/50 backdrop-blur-sm border border-white/30 hover:bg-blue-50 hover:scale-105 transition font-medium text-sm"
                >
                  <Icon path={getIconPath(child.icon)} size={1.2} />
                  <span className="text-center truncate">{child.name}</span>
                </button>
              ))}
            </div>
            // </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white/80 backdrop-blur-md p-3 rounded-b-[32px] shadow-inner">
          <span className="text-gray-500 text-sm text-center block">Powered By @IsovaTech</span>
        </div>
      </div>
    </div>
  );
}
