import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FiHome, FiSettings, FiUser, FiBarChart2 } from "react-icons/fi";



interface SidebarItem {
  id: string;
  label: string;
  icon?: any;
};

interface SidebarProps {
  items: SidebarItem[];
};

export default function Sidebar() {
  const items = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "analytics", label: "Analytics", icon: FiBarChart2 },
  { id: "profile", label: "Profile", icon: FiUser },
  { id: "settings", label: "Settings", icon: FiSettings },
];
  const [collapsed, setCollapsed] = useState(true);
  const [active, setActive] = useState<string | null>(items?.[0]?.id ?? null);

  const handleSelect = (id: string) => {
    setActive(id);
  };





  return (
    <div
      className={`flex flex-col h-screen p-3 transition-width duration-200 ease-in-out shadow-lg`}
      style={{ width: collapsed ? 72 : 240, backgroundColor: "#57727f" }}
      aria-label="Sidebar navigation"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`flex items-center gap-2 ${collapsed ? "justify-center w-full" : ""}`}>
          <div
            className="h-10  rounded-md bg-white/20 flex items-center justify-center text-white font-bold"
            title="Logo"
          >
            {collapsed ? null : "SyncAid"}
          </div>
          {/* {!collapsed && <h1 className="text-white text-lg font-semibold">My App</h1>} */}
        </div>

        <div className={`${collapsed ? 'w-full flex justify-start' : ''}`}>
          <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="p-1 rounded-md hover:bg-white/10 text-white focus:outline-none"
        >
          {collapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
        </button>
        </div>
      </div>

      <nav className="flex-1 overflow-auto">
        <ul className="flex flex-col gap-2">
          {items.map((it) => {
            const Icon = it.icon;
            const isActive = active === it.id;
            return (
              <li key={it.id}>
                <button
                  onClick={() => handleSelect(it.id)}
                  className={`w-full flex items-center gap-3 p-2 rounded-md transition-colors duration-150 focus:outline-none
                    ${isActive ? "bg-white/20 text-white" : "text-white/90 hover:bg-white/10"}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {Icon ? (
                    <span className="flex items-center justify-center h-6 w-6">
                      <Icon />
                    </span>
                  ) : (
                    <span className="inline-block h-6 w-6 rounded bg-white/20" />
                  )}

                  {!collapsed && <span className="text-sm font-medium">{it.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-4">
        <div className="text-xs text-white/80">{!collapsed && "Logged in as"}</div>
        <div className={`mt-1 text-white font-semibold ${collapsed ? "text-center" : ""}`}>Admin</div>
      </div>
    </div>
  );
}
