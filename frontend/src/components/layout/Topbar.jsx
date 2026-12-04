
import { Search, Bell, Command, Menu } from "lucide-react";

export default function Topbar({
  activePage,
  onSearch,
  onCommand,
  onMenu
}) {
  return (
    <header className="nx-topbar">
      <div className="nx-topbar-left">
        <button className="nx-mobile-menu" onClick={onMenu}>
          <Menu size={20} />
        </button>

        <div className="nx-breadcrumb">
          <span>Workspace</span>
          <span className="nx-separator">/</span>
          <strong>{activePage}</strong>
        </div>
      </div>

      <div className="nx-topbar-right">
        <button
          className="nx-global-search"
          onClick={onCommand}
          aria-label="Open global search"
        >
          <Search size={17} />
          <span>Search anything...</span>
          <kbd>Ctrl K</kbd>
        </button>

        <button
          className="nx-notification"
          title="Notifications"
          onClick={() => onSearch("__notifications__")}
        >
          <Bell size={19} />
          <span />
        </button>

        <div className="nx-admin-profile">
          <div className="nx-admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <small>Management</small>
          </div>
        </div>
      </div>
    </header>
  );
}
