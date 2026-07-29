"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { APP } from "@/config/app";
import { navigation } from "@/config/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img
          src="/cagi-logo.png"
          alt={APP.organisation}
          className="sidebar-logo"
        />

        <div className="product-name">
          <span>{APP.shortName}</span>
          <small>{APP.release}</small>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`sidebar-link ${
                active ? "sidebar-link-active" : ""
              }`}
            >
              <span className="sidebar-link-icon">
                <Icon size={18} strokeWidth={2} />
              </span>

              <span>{item.label}</span>

              {item.badge && (
                <span className="sidebar-badge">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="beta-status">
          <span className="status-dot" />

          <div>
            <strong>{APP.release}</strong>
            <small>Version {APP.version}</small>
          </div>
        </div>
      </div>
    </aside>
  );
}