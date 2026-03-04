import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    HiOutlineHome, HiOutlineDocumentText, HiOutlinePlusCircle,
    HiOutlineUsers, HiOutlineTag, HiOutlineChartBar,
    HiOutlineChatBubbleLeftRight, HiOutlineXMark, HiOutlineClipboardDocumentList,
    HiOutlineAcademicCap, HiOutlineMap, HiOutlineCpuChip, HiOutlineBolt
} from 'react-icons/hi2'

const studentLinks = [
    { to: '/dashboard', label: 'Engine', icon: HiOutlineHome },
    { to: '/complaints/new', label: 'Submit', icon: HiOutlinePlusCircle },
    { to: '/complaints', label: 'Logbook', icon: HiOutlineDocumentText },
    { to: '/map', label: 'Geospatial', icon: HiOutlineMap },
    { to: '/chatbot', label: 'AI Terminal', icon: HiOutlineChatBubbleLeftRight },
]

const staffLinks = [
    { to: '/dashboard', label: 'Operations', icon: HiOutlineHome },
    { to: '/complaints/assigned', label: 'Assigned', icon: HiOutlineClipboardDocumentList },
    { to: '/complaints/all', label: 'Universe', icon: HiOutlineDocumentText },
]

const adminLinks = [
    { to: '/dashboard', label: 'Control', icon: HiOutlineHome },
    { to: '/analytics', label: 'Telemetry', icon: HiOutlineChartBar },
    { to: '/complaints/all', label: 'Registry', icon: HiOutlineDocumentText },
    { to: '/users', label: 'Directory', icon: HiOutlineUsers },
    { to: '/categories', label: 'Protocols', icon: HiOutlineTag },
    { to: '/knowledge', label: 'Core Info', icon: HiOutlineAcademicCap },
]

export default function Sidebar({ open, onClose }) {
    const { user } = useAuth()

    const links = user?.role === 'admin' ? adminLinks
        : user?.role === 'category_staff' ? staffLinks
            : studentLinks

    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed lg:static inset-y-0 left-0 z-50
                w-64 bg-zinc-950 border-r border-zinc-900
                flex flex-col transition-transform duration-300 ease-in-out
                ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Logo Section */}
                <div className="h-20 flex items-center px-6 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center shadow-lg group">
                            <HiOutlineCpuChip className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-black text-lg text-white leading-none tracking-tighter uppercase">
                                ASTU SMART
                            </span>
                            <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mt-1">
                                Node: Central-01
                            </span>
                        </div>
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-thin">
                    <div className="mb-4 px-2">
                        <h4 className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.2em] mb-4">System Access</h4>
                        <div className="space-y-1">
                            {links.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 group ${isActive
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                            : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent hover:border-zinc-800'
                                        }`
                                    }
                                >
                                    <link.icon className="w-5 h-5 flex-shrink-0" />
                                    <span className="uppercase tracking-wide">{link.label}</span>
                                </NavLink>
                            ))}
                        </div>
                    </div>
                </nav>

                {/* Profile Widget */}
                <div className="p-4 mt-auto border-t border-zinc-900 bg-black/40">
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-lg">
                            {user?.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-black text-white truncate uppercase tracking-tight">{user?.name}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">{user?.role?.replace('_', ' ')}</span>
                            </div>
                        </div>
                        <HiOutlineBolt className="text-zinc-700 hover:text-amber-500 cursor-pointer transition-colors" />
                    </div>
                </div>
            </aside>
        </>
    )
}
