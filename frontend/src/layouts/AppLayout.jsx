import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

function AppLayout() {
    return (
        <div className="min-h-screen flex bg-[#101827] text-white">
            <Sidebar />

            <main className="flex-1 min-w-0 min-h-screen p-4 lg:p-8">
                <Outlet />
            </main>
        </div>
    )
}

export default AppLayout
