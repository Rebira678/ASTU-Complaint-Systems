import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useNavigate } from 'react-router-dom'
import { HiOutlineBars3, HiOutlineSun, HiOutlineMoon, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2'

export default function Topbar({ onMenuClick }) {
    const { user, logout } = useAuth()
    const { darkMode, toggleDarkMode } = useTheme()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <header className="h-20 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-900 px-6 flex items-center justify-between flex-shrink-0 z-30">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl transition-all border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800"
                >
                    <HiOutlineBars3 className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
                </button>
                <div className="hidden sm:flex flex-col">
                    <h1 className="text-xs font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] leading-none mb-1">
                        Deployment Zone
                    </h1>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">
                        ASTU Smart Governance System
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    onClick={toggleDarkMode}
                    className="p-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800"
                    title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {darkMode ? (
                        <HiOutlineSun className="w-5 h-5 text-blue-400 animate-pulse" />
                    ) : (
                        <HiOutlineMoon className="w-5 h-5 text-zinc-500" />
                    )}
                </button>

                <div className="h-8 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-2" />

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-zinc-500 font-bold text-xs uppercase tracking-widest hover:bg-red-500/10 hover:text-red-500 transition-all border border-transparent hover:border-red-500/20"
                    title="Terminate Session"
                >
                    <span className="hidden md:inline">Terminate</span>
                    <HiOutlineArrowRightOnRectangle className="w-5 h-5" />
                </button>
            </div>
        </header>
    )
}
