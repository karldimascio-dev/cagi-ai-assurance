import { APP } from "@/config/app";

export function Header() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">AI Governance Workspace</p>
        <h1>{APP.name}</h1>
      </div>

      <div className="topbar-actions">
        <button
          className="icon-button"
          type="button"
          aria-label="Notifications"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8a2.5 2.5 0 0 0 2.4 2Zm7-5-2-2V9a5 5 0 0 0-4-4.9V2h-2v2.1A5 5 0 0 0 7 9v6l-2 2v1h14v-1Z" />
          </svg>
        </button>

        <div className="user-profile">
          <div className="user-avatar">KD</div>

          <div>
            <strong>Karl DiMascio</strong>
            <span>Platform Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}