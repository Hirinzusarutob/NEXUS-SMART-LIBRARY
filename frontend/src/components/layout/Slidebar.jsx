
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowLeftRight,
  Bookmark,
  Wallet,
  ChartNoAxesCombined,
  Map,
  Settings,
  ShieldCheck,
  GraduationCap,
  ChevronLeft,
  Library,
  LogOut
} from "lucide-react";

const groups = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Catalogue", icon: BookOpen },
      { name: "Members", icon: Users }
    ]
  },
  {
    title: "OPERATIONS",
    items: [
      { name: "Circulation", icon: ArrowLeftRight },
      { name: "Reservations", icon: Bookmark },
      { name: "Fines", icon: Wallet }
    ]
  },
  {
    title: "INTELLIGENCE",
    items: [
      { name: "Analytics", icon: ChartNoAxesCombined },
      { name: "Shelf Navigator", icon: Map },
      { name: "Audit Logs", icon: ShieldCheck }
    ]
  }
];

export default function Sidebar({
  activePage,
  onNavigate,
  collapsed,
  onToggle,
  onLogout
}) {
  return (
    <aside className={`nx-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="nx-brand">
        <div className="nx-brand-icon">
          <Library size={23} />
        </div>

        {!collapsed && (
          <div className="nx-brand-text">
            <strong>NEXUS</strong>
            <span>INTELLIGENT LIBRARY</span>
          </div>
        )}
      </div>

      <div className="nx-workspace">
        {!collapsed && <span>MAIN WORKSPACE</span>}
        <div className="nx-workspace-card">
          <div className="nx-workspace-avatar">
            <GraduationCap size={19} />
          </div>
          {!collapsed && (
            <div>
              <strong>Central Library</strong>
              <small>Management portal</small>
            </div>
          )}
        </div>
      </div>

      <nav className="nx-navigation">
        {groups.map(group => (
          <div className="nx-nav-group" key={group.title}>
            {!collapsed && (
              <div className="nx-nav-heading">{group.title}</div>
            )}

            {group.items.map(item => {
              const Icon = item.icon;
              const active = activePage === item.name;

              return (
                <button
                  key={item.name}
                  title={collapsed ? item.name : undefined}
                  className={`nx-nav-link ${active ? "selected" : ""}`}
                  onClick={() => onNavigate(item.name)}
                >
                  <Icon size={19} />
                  {!collapsed && <span>{item.name}</span>}
                  {active && !collapsed && (
                    <span className="nx-nav-indicator" />
                  )}
                </button>
              );
            })}
          </div>
        ))}

        <div className="nx-nav-group">
          {!collapsed && <div className="nx-nav-heading">SYSTEM</div>}
          <button
            className={`nx-nav-link ${activePage === "Settings" ? "selected" : ""}`}
            onClick={() => onNavigate("Settings")}
            title={collapsed ? "Settings" : undefined}
          >
            <Settings size={19} />
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      </nav>

      <div className="nx-sidebar-footer">
        <div className="nx-online">
          <span className="nx-online-dot" />
          {!collapsed && <span>Application online</span>}
        </div>

        <button className="nx-collapse" onClick={onToggle}>
          <ChevronLeft
            size={18}
            style={{
              transform: collapsed ? "rotate(180deg)" : "none"
            }}
          />
          {!collapsed && <span>Collapse sidebar</span>}
        </button>

        <button className="nx-logout" onClick={onLogout}>
          <LogOut size={18} />
          {!collapsed && <span>Sign out</span>}
        </button>
      </div>
    </aside>
  );
}
