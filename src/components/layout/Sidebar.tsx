import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../utils/cn";

const NAV_ITEMS = [
  { to: "/", label: "Board" },
  { to: "/analytics", label: "Analytics" },
];

export function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-56 shrink-0 border-r border-ink-border bg-ink-panel flex flex-col">
      <div className="px-5 py-5 border-b border-ink-border">
        <p className="font-display text-lg font-semibold tracking-tight">Console</p>
        <p className="text-xs text-muted mt-0.5">Todo Ops</p>
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm transition-colors",
                isActive ? "bg-amber/10 text-amber font-medium" : "text-muted hover:text-paper hover:bg-ink-raised"
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-ink-border">
        <p className="text-xs text-muted">Signed in as</p>
        <p className="text-sm font-mono truncate">{user?.username}</p>
        <button onClick={logout} className="mt-2 text-xs text-muted hover:text-signal-urgent transition-colors">
          Sign out
        </button>
      </div>
    </aside>
  );
}
