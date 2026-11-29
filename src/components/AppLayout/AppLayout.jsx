import { useState } from 'react'
import Header from '../Header/Header.jsx'
import Sidebar from '../Sidebar/Sidebar.jsx'

export default function AppLayout({ activeId, userName, accessType, styles, content, children }) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false)

  return (
    <div className={styles.pageShell}>
      <Header
        userName={userName}
        accessType={accessType}
        navigationExpanded={isSidebarExpanded}
        onNavigationToggle={setIsSidebarExpanded}
      />
      <div className={styles.pageBody}>
        <button
          type="button"
          className={`${styles.pageOverlay}${isSidebarExpanded ? ` ${styles.overlayVisible}` : ''}`}
          aria-label="Fechar navegação"
          aria-hidden={!isSidebarExpanded}
          tabIndex={isSidebarExpanded ? 0 : -1}
          onClick={() => setIsSidebarExpanded(false)}
        />
        <Sidebar
          expanded={isSidebarExpanded}
          onExpand={() => setIsSidebarExpanded(true)}
          onCollapse={() => setIsSidebarExpanded(false)}
          activeId={activeId}
          userName={userName}
          accessType={accessType}
        />
        {content}
      </div>
      {children}
    </div>
  )
}
