import { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Icon from "@mdi/react";
import {
  mdiAccountCircleOutline,
  mdiViewDashboardOutline,
  mdiLogoutVariant,
  mdiClose,
  mdiArrowLeft 
} from "@mdi/js";

export default function FuturisticSidebar({ isOpen, onClose }) {
  const { auth } = usePage().props;
  const user = auth?.user;

  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [activeDetail, setActiveDetail] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [nextState, setNextState] = useState({ menu: null, submenu: null });

  const menuItems = [
    { 
      label: "Dashboard", 
      icon: mdiViewDashboardOutline, 
      submenus: [
        { 
          label: "Submenu 1", 
          detail: "Detail Submenu 1",
          children: [
            { label: "Detail 1A" },
            { label: "Detail 1B" }
          ]
        },
        { 
          label: "Submenu 2", 
          detail: "Detail Submenu 2",
          children: [
            { label: "Detail 2A" },
            { label: "Detail 2B" }
          ]
        }
      ]
    },
    { 
      label: "Menu 2", 
      icon: mdiViewDashboardOutline, 
      submenus: [
        { 
          label: "Submenu A", 
          detail: "Detail Submenu A",
          children: [
            { label: "Detail A1" },
            { label: "Detail A2" }
          ]
        },
        { 
          label: "Submenu B", 
          detail: "Detail Submenu B",
          children: [
            { label: "Detail B1" },
            { label: "Detail B2" }
          ]
        }
      ]
    },
  ];

  useEffect(() => {
    setActiveSubmenu(null);
    setActiveDetail(null);
  }, [activeMenu]);

  const handleTransition = (menu = null, submenu = null, detail = null) => {
    setAnimating(true);
    setNextState({ menu, submenu });
    setTimeout(() => {
      setActiveMenu(menu);
      setActiveSubmenu(submenu);
      setActiveDetail(detail);
      setAnimating(false);
    }, 300);
  };

  const handleClose = () => {
    onClose();
  };

  const handleBack = () => {
    if (activeDetail) {
      // Kembali dari detail menu ke submenu
      handleTransition(activeMenu, activeSubmenu, null);
    } else if (activeSubmenu) {
      // Kembali dari submenu ke menu utama
      handleTransition(activeMenu, null, null);
    } else if (activeMenu) {
      // Kembali dari menu utama ke awal
      handleTransition(null, null, null);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Glassy Overlay */}
      <div
        onClick={handleClose}
        className={`
          absolute inset-0 bg-black/20 backdrop-blur-lg
          transition-opacity duration-500
          ${isOpen ? 'opacity-100' : 'opacity-0'}
        `}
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
          ${isOpen
            ? 'opacity-100 translate-y-0 scale-y-100'
            : 'opacity-0 -translate-y-6 scale-y-[0.96]'}
        `}
      >
        {/* Header Card */}
        {user && (
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md rounded-t-[32px] shadow-md h-10 flex items-center justify-center relative px-4">
            {(activeMenu || activeSubmenu || activeDetail) && (
              <button
                onClick={handleBack}
                className="absolute left-4 h-7 w-7 rounded-full bg-orange-100 hover:bg-orange-200 flex items-center justify-center transition"
              >
                <Icon path={mdiArrowLeft} size={0.8} className="text-orange-600" />
              </button>
            )}

            <div className="h-7 w-7 rounded-full bg-blue-100 flex items-center justify-center">
              <Icon path={mdiAccountCircleOutline} size={2} className="text-blue-600" />
            </div>

            <button
              onClick={handleClose}
              className="absolute right-4 h-7 w-7 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition"
            >
              <Icon path={mdiClose} size={0.8} className="text-red-600" />
            </button>
          </div>
        )}

        {/* Scroll Area */}
        <div className="flex-1 overflow-auto px-4 py-4">
          {/* Menu Utama */}
          {!activeMenu && (
            <div
              className={`
                grid gap-3 place-content-start transition-all duration-300
                ${animating ? 'opacity-0 -translate-x-6' : 'opacity-100 translate-x-0'}
              `}
              style={{
                gridAutoFlow: 'row',
                gridTemplateColumns: 'repeat(7, 129px)',
                gridAutoRows: '129px',
              }}
            >
              {menuItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTransition(item.label, null, null)}
                  className="w-[129px] h-[129px] flex flex-col items-center justify-center gap-2 rounded-xl bg-white/80 backdrop-blur-md shadow hover:scale-105 transition font-medium"
                >
                  <Icon path={item.icon} size={1.5} />
                  <span className="text-sm text-center">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Submenu */}
          {activeMenu && !activeSubmenu && (
            <div
              className={`
                grid gap-3 place-content-start transition-all duration-300
                ${animating ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'}
              `}
              style={{
                gridAutoFlow: 'row',
                gridTemplateColumns: 'repeat(7, 129px)',
                gridAutoRows: '129px',
              }}
            >
              {menuItems
                .find(m => m.label === activeMenu)
                ?.submenus.map((sub, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleTransition(activeMenu, sub, null)}
                    className="w-[129px] h-[129px] flex flex-col items-center justify-center gap-2 rounded-xl bg-white/80 backdrop-blur-md shadow hover:scale-105 transition font-medium"
                  >
                    <span className="text-sm text-center">{sub.label}</span>
                  </button>
                ))}
            </div>
          )}

          {/* Detail Menu (child dari submenu) */}
          {activeSubmenu && activeSubmenu.children && (
            <div
              className={`
                grid gap-3 place-content-start transition-all duration-300
                ${animating ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'}
              `}
              style={{
                gridAutoFlow: 'row',
                gridTemplateColumns: 'repeat(7, 120px)',
                gridAutoRows: '120px',
              }}
            >
              {activeSubmenu.children.map((child, idx) => (
                <button
                  key={idx}
                  onClick={() => window.location.href = `/route/${child.label}`} // klik langsung redirect
                  className="w-[120px] h-[120px] flex flex-col items-center justify-center gap-1 rounded-xl
                            bg-white/50 backdrop-blur-sm border border-white/30
                            hover:bg-blue-50 hover:scale-105 transition font-medium text-sm"
                >
                  <span className="text-center truncate">{child.label}</span>
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-white/80 backdrop-blur-md p-3 rounded-b-[32px] shadow-inner">
          <span className="text-gray-500 text-sm text-center block">
            Powered By @IsovaTech
          </span>
        </div>
      </div>
    </div>
  );
}
