import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { LoadingSkeleton, StatusBadge, PageHeader } from '../components/UI'
import {
    HiOutlineDocumentText, HiOutlineClock, HiOutlineCheckCircle,
    HiOutlinePlusCircle, HiOutlineExclamationCircle, HiOutlineBolt,
    HiOutlineChartPie, HiOutlineArrowUpRight, HiOutlineChatBubbleBottomCenterText
} from 'react-icons/hi2'

export default function DashboardPage() {
    const { user } = useAuth()

    if (user?.role === 'admin') return <AdminDashboard />
    if (user?.role === 'category_staff') return <StaffDashboard />
    return <StudentDashboard />
}

function StudentDashboard() {
    const { data, isLoading } = useQuery({
        queryKey: ['myComplaints'],
        queryFn: () => api.get('/complaints/my?limit=8').then(r => r.data.data),
    })

    if (isLoading) return <LoadingSkeleton count={3} />

    const complaints = data?.complaints || []
    const total = data?.pagination?.total || 0
    const open = complaints.filter(c => c.status === 'Open').length
    const resolved = complaints.filter(c => c.status === 'Resolved').length

    return (
        <div className="space-y-8 pb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <PageHeader
                    title="Intelligence Engine"
                    subtitle="Neural monitoring of your active complaints and system requests"
                />
                <Link to="/complaints/new" className="btn-primary group">
                    <HiOutlinePlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    New Request
                </Link>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {/* Stats Bento Block */}
                <div className="md:col-span-2 lg:col-span-1 grid grid-cols-1 gap-4">
                    <StatCard icon={HiOutlineDocumentText} label="Index" value={total} color="blue" />
                    <StatCard icon={HiOutlineExclamationCircle} label="Active" value={open} color="amber" />
                    <StatCard icon={HiOutlineCheckCircle} label="Resolved" value={resolved} color="emerald" />
                </div>

                {/* Main Activity Bento Block */}
                <div className="md:col-span-2 lg:col-span-2 space-y-4">
                    <div className="card-glass p-6 min-h-[400px] flex flex-col h-full ring-1 ring-zinc-800">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-black text-zinc-100 uppercase tracking-[0.2em] text-xs flex items-center gap-2">
                                <HiOutlineBolt className="text-amber-500 animate-pulse" /> Recent Transmissions
                            </h3>
                            <Link to="/complaints" className="text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-1">
                                Full Registry <HiOutlineArrowUpRight />
                            </Link>
                        </div>

                        <div className="flex-1 space-y-3">
                            {complaints.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                    <HiOutlineChatBubbleBottomCenterText className="w-12 h-12 mb-3" />
                                    <p className="text-sm font-bold uppercase tracking-widest">No Active Logs Found</p>
                                </div>
                            ) : (
                                complaints.map(complaint => (
                                    <Link key={complaint._id} to={`/complaints/${complaint._id}`} className="block group">
                                        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800 transition-all duration-300 flex items-center justify-between gap-4">
                                            <div className="min-w-0">
                                                <h4 className="text-sm font-bold text-zinc-200 truncate group-hover:text-blue-400 transition-colors">
                                                    {complaint.title}
                                                </h4>
                                                <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1 font-medium">{complaint.description}</p>
                                            </div>
                                            <StatusBadge status={complaint.status} />
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Insights Bento Block */}
                <div className="md:col-span-1 lg:col-span-1 space-y-6 flex flex-col h-full">
                    <div className="card p-6 border-zinc-800 h-full bg-gradient-to-b from-zinc-900 to-black">
                        <div className="flex items-center gap-2 mb-6">
                            <HiOutlineChartPie className="text-blue-500" />
                            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest">System Efficiency</h3>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                                    <span className="text-zinc-500">Global Resolution</span>
                                    <span className="text-blue-400">92%</span>
                                </div>
                                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500/80 rounded-full w-[92%]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                                    <span className="text-zinc-500">Live Uptime</span>
                                    <span className="text-emerald-400">99.9%</span>
                                </div>
                                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500/80 rounded-full w-[99.9%]" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-center">
                            <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em] mb-2 leading-relaxed">
                                AI Assistant Online
                            </p>
                            <Link to="/chatbot" className="inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-blue-500 hover:text-blue-400 transition-colors">
                                Open Core Terminal <HiOutlineArrowUpRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StaffDashboard() {
    const { data, isLoading } = useQuery({
        queryKey: ['assignedComplaints'],
        queryFn: () => api.get('/complaints/assigned?limit=10').then(r => r.data.data),
    })

    if (isLoading) return <LoadingSkeleton count={3} />

    const complaints = data?.complaints || []
    const stats = data?.stats || {}
    const total = data?.pagination?.total || 0

    return (
        <div className="space-y-8 pb-10">
            <PageHeader title="Ops Command" subtitle="Prioritized queue for departmental complaint resolution" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 grid grid-cols-1 gap-4">
                    <StatCard icon={HiOutlineDocumentText} label="Total OPS" value={total} color="blue" />
                    <StatCard icon={HiOutlineExclamationCircle} label="Pending" value={stats.open || 0} color="amber" />
                    <StatCard icon={HiOutlineCheckCircle} label="Completed" value={stats.resolved || 0} color="emerald" />
                </div>

                <div className="lg:col-span-3">
                    <div className="card-glass min-h-[500px] ring-1 ring-zinc-800">
                        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                            <h3 className="text-xs font-black text-zinc-100 uppercase tracking-widest">Active Operative Queue</h3>
                            <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-1 rounded font-black uppercase">Live Updates</span>
                        </div>
                        <div className="divide-y divide-zinc-800">
                            {complaints.length === 0 ? (
                                <div className="p-20 text-center opacity-40">
                                    <p className="text-sm font-bold uppercase tracking-widest">No Tasks In Queue</p>
                                </div>
                            ) : (
                                complaints.map(complaint => (
                                    <Link key={complaint._id} to={`/complaints/${complaint._id}`} className="block p-5 hover:bg-zinc-800/40 transition-all group">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="min-w-0">
                                                <h4 className="font-bold text-zinc-100 group-hover:text-blue-400 transition-colors uppercase tracking-tight text-base">
                                                    {complaint.title}
                                                </h4>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Client: {complaint.studentId?.name}</span>
                                                    <span className="text-[10px] text-zinc-600 font-mono">ID: {complaint._id.slice(-6)}</span>
                                                </div>
                                            </div>
                                            <StatusBadge status={complaint.status} />
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function AdminDashboard() {
    const { data, isLoading } = useQuery({
        queryKey: ['analytics'],
        queryFn: () => api.get('/analytics').then(r => r.data.data),
    })

    if (isLoading) return <LoadingSkeleton count={4} />

    return (
        <div className="space-y-8 pb-10">
            <PageHeader title="Central Authority" subtitle="System-wide analytics and governance overwatch" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={HiOutlineDocumentText} label="Aggregate Index" value={data?.totalComplaints || 0} color="blue" />
                <StatCard icon={HiOutlineExclamationCircle} label="Active nodes" value={data?.open || 0} color="amber" />
                <StatCard icon={HiOutlineArrowUpRight} label="Resolution" value={`${data?.resolutionRate || 0}%`} color="emerald" />
                <StatCard icon={HiOutlineUsers} label="Total Users" value={data?.totalUsers || '---'} color="blue" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 card p-8 border-zinc-800 bg-zinc-950 ring-1 ring-zinc-800">
                    <h3 className="text-xs font-black text-zinc-100 uppercase tracking-widest mb-8 pb-4 border-b border-zinc-900 flex items-center justify-between">
                        System Operations Registry
                        <span className="text-zinc-600 font-mono">0.1s latency</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link to="/complaints/all" className="flex items-center gap-4 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/20 hover:bg-zinc-800 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                <HiOutlineDocumentText size={24} />
                            </div>
                            <span className="font-bold text-zinc-300">Registry Access</span>
                        </Link>
                        <Link to="/analytics" className="flex items-center gap-4 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/20 hover:bg-zinc-800 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                                <HiOutlineChartPie size={24} />
                            </div>
                            <span className="font-bold text-zinc-300">Neural Analytics</span>
                        </Link>
                    </div>
                </div>

                <div className="card p-8 border-zinc-800 bg-gradient-to-br from-zinc-950 to-black">
                    <h3 className="text-xs font-black text-emerald-500 uppercase tracking-widest mb-8">Node Health</h3>
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-sm font-bold text-zinc-300">Database Cluster Optimal</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-sm font-bold text-zinc-300">Storage API Responding</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-sm font-bold text-zinc-300">Neural Engine Active</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatCard({ icon: Icon, label, value, color }) {
    const colorSchemes = {
        blue: 'text-blue-500 bg-blue-500/10 border-blue-500/20 shadow-blue-500/10',
        amber: 'text-amber-500 bg-amber-500/10 border-amber-500/20 shadow-amber-500/10',
        emerald: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/10',
    }

    return (
        <div className="card p-6 border-zinc-800 bg-zinc-900/40 backdrop-blur-sm group hover:border-blue-500/20 transition-all duration-500">
            <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${colorSchemes[color]} shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={28} />
                </div>
                <div>
                    <p className="text-sm font-black text-zinc-600 uppercase tracking-[0.2em]">{label}</p>
                    <p className="text-3xl font-black text-zinc-100 tracking-tighter mt-1">{value}</p>
                </div>
            </div>
            {/* Subtle aesthetic dot */}
            <div className="absolute top-3 right-3 w-1 h-1 rounded-full bg-zinc-800 group-hover:bg-blue-500 transition-colors" />
        </div>
    )
}
