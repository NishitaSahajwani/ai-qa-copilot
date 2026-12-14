import { Bell, ChevronDown, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ searchValue, onSearchChange }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.current?.focus();
      }
    };
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);
  return (
    <header className="topbar">
      <label className="header-search">
        <Search size={17} aria-hidden="true" />
        <span className="sr-only">Search scans and issues</span>
        <input ref={searchInput} value={searchValue} onChange={(event) => onSearchChange(event.target.value)} type="search" placeholder="Search scans, issues..." />
        <kbd aria-hidden="true">⌘ K</kbd>
      </label>
      <div className="header-actions">
        <div className="notification-wrap">
          <button className="notification-button" type="button" aria-label="Notifications" aria-expanded={showNotifications} onClick={() => setShowNotifications((open) => !open)}>
            <Bell size={19} aria-hidden="true" /><span className="notification-dot" aria-hidden="true" />
          </button>
          {showNotifications && <div className="notification-popover" role="status"><strong>You’re all caught up</strong><span>New scan updates will appear here.</span></div>}
        </div>
        <div className="profile-display">
          <span className="profile-avatar">QA</span><span className="profile-info"><strong>QA Admin</strong><small>Administrator</small></span><ChevronDown size={15} aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
