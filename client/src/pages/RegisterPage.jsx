import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'
import {
    HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineUser,
    HiOutlineArrowRight, HiOutlineEye, HiOutlineEyeSlash,
    HiOutlineCpuChip, HiOutlineCubeTransparent, HiOutlineBolt,
    HiOutlineSquare3Stack3D
} from 'react-icons/hi2'

export default function RegisterPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { register, user } = useAuth()
    const navigate = useNavigate()

    // Redirect if already logged in
    if (user) {
        navigate('/dashboard', { replace: true })
        return null
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!name || !email || !password) return toast.error('Please fill in all fields')

        setIsLoading(true)
        try {
            await register(name, email, password)
            toast.success('Identity Provisioned')
            navigate('/dashboard')
        } catch (error) {
            toast.error(error.response?.data?.message || 'Provisioning failed')
        } finally {
            setIsLoading(false)
        }
    }

    const handleGoogleLogin = () => {
        const apiUrl = import.meta.env.VITE_API_URL || ''
        window.location.href = `${apiUrl}/api/auth/google`
    }

    return (
        <div className="min-h-screen flex bg-zinc-950 overflow-hidden font-sans selection:bg-blue-500/30">
            {/* Left Column: Project Narrative */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-zinc-900 border-r border-white/5 flex-col justify-between p-16 overflow-hidden">
                {/* Background Decor */}
                <div className="absolute inset-0 glass-grid opacity-20 pointer-events-none" />
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-emerald-600/10 via-transparent to-blue-600/5 pointer-events-none" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-16">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
                            <HiOutlineCpuChip className="w-7 h-7 text-white" />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tighter uppercase">ASTU <span className="text-blue-500">SMART</span></span>
                    </div>

                    <div className="space-y-12">
                        <h2 className="text-6xl font-extrabold text-white leading-[1.1] tracking-tighter max-w-lg">
                            Institutional <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">Intelligence.</span>
                        </h2>

                        <div className="grid grid-cols-1 gap-8 max-w-md">
                            <div className="flex gap-5 group">
                                <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex flex-shrink-0 items-center justify-center group-hover:border-blue-500/50 transition-colors">
                                    <HiOutlineSquare3Stack3D className="w-6 h-6 text-zinc-400 group-hover:text-blue-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg mb-1">Decentralized Reporting</h4>
                                    <p className="text-zinc-500 text-sm leading-relaxed">Direct communication channels between students and administration units.</p>
                                </div>
                            </div>
                            <div className="flex gap-5 group">
                                <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex flex-shrink-0 items-center justify-center group-hover:border-blue-500/50 transition-colors">
                                    <HiOutlineBolt className="w-6 h-6 text-zinc-400 group-hover:text-blue-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg mb-1">Real-time Resolution</h4>
                                    <p className="text-zinc-500 text-sm leading-relaxed">Instant notification system keeping all parties informed of progress and milestones.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                    <div className="flex gap-4">
                        <div className="w-1 h-1 rounded-full bg-blue-500" />
                        <div className="w-1 h-1 rounded-full bg-zinc-800" />
                        <div className="w-1 h-1 rounded-full bg-zinc-800" />
                    </div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Global Protocol Rev: 2.0.1</span>
                </div>
            </div>

            {/* Right Column: Action Terminal (Register Form) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-20 relative">
                {/* Mobile Background Elements */}
                <div className="lg:hidden absolute inset-0 glass-grid opacity-10 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="w-full max-w-md z-10 animate-fade-in">
                    <div className="mb-10 lg:hidden flex flex-col items-center">
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl mb-4">
                            <HiOutlineCpuChip className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-white tracking-tighter uppercase">ASTU SMART</h1>
                    </div>

                    <div className="space-y-2 mb-10 text-center lg:text-left">
                        <h3 className="text-3xl font-extrabold text-white tracking-tight">Provision Account</h3>
                        <p className="text-zinc-500 font-medium">Join the ASTU Smart digital ecosystem.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="label">Full Identity Name</label>
                            <div className="relative group/input">
                                <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within/input:text-blue-500 transition-colors" size={20} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="input-field pl-12"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="label">Institutional Email</label>
                            <div className="relative group/input">
                                <HiOutlineEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within/input:text-blue-500 transition-colors" size={20} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-field pl-12"
                                    placeholder="name@astu.edu.et"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="label">Secret Cipher</label>
                            <div className="relative group/input">
                                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within/input:text-blue-500 transition-colors" size={20} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field pl-12 pr-12"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <HiOutlineEyeSlash size={20} /> : <HiOutlineEye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary w-full py-4 text-base tracking-wide mt-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>Initialize Identity <HiOutlineArrowRight className="ml-1" size={18} /></>
                            )}
                        </button>
                    </form>

                    <div className="relative my-10">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-zinc-800"></div>
                        </div>
                        <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em]">
                            <span className="px-4 bg-zinc-950 text-zinc-600">Unified Access</span>
                        </div>
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 font-bold text-sm hover:bg-zinc-800 hover:border-zinc-700 transition-all active:scale-[0.98]"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Google Workspace
                    </button>

                    <p className="mt-10 text-center text-zinc-500 text-sm font-medium">
                        Already in the system?{' '}
                        <Link to="/login" className="text-blue-500 hover:text-blue-400 font-bold transition-colors">
                            Authorize session
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
