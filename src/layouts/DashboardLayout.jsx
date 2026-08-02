import { useState } from 'react'
import { Outlet, useOutletContext } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import DashboardNavbar from '../components/layout/DashboardNavbar'

// Shared shell for Admin / Doctor / Patient dashboards: sidebar + topbar
// + content outlet. `role` and `title` are passed in from each route.
export default function DashboardLayout({ role, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen flex bg-grid-light [background-size:20px_20px]">
      <Sidebar role={role} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 min-w-0 px-3 sm:px-5 lg:px-6 py-3">
        <DashboardNavbar onMenuClick={() => setSidebarOpen(true)} title={title} />
        <main className="pb-10">
          <Outlet context={{ role }} />
        </main>
      </div>
    </div>
  )
}

export function useDashboardRole() {
  return useOutletContext()
}
