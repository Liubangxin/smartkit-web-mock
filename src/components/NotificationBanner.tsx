import { useState } from 'react';

export function NotificationBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="notif-banner" onClick={() => setVisible(false)}>
      <span className="notif-icon">📢</span>
      <span>补丁库待更新，点击<a href="#" onClick={(e) => e.stopPropagation()}>更新</a>。</span>
    </div>
  );
}
