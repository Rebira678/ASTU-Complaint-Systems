import { PageHeader } from '../components/UI'
import { HiOutlineMap, HiOutlineMapPin } from 'react-icons/hi2'

export default function MapPage() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Campus Intelligence"
                subtitle="High-precision interactive map of ASTU facilities and departments"
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Information Panel */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="card p-6 border-blue-500/10 bg-blue-500/5 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                                <HiOutlineMapPin size={24} />
                            </div>
                            <h3 className="font-bold text-zinc-100 uppercase tracking-tighter text-lg">Quick Guide</h3>
                        </div>
                        <ul className="space-y-3 text-sm">
                            <li className="flex gap-2 text-zinc-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                                Interactive navigation of campus blocks and facilities.
                            </li>
                            <li className="flex gap-2 text-zinc-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                                Real-time location of departmental offices.
                            </li>
                            <li className="flex gap-2 text-zinc-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                                Accessibility routes and essential services.
                            </li>
                        </ul>
                    </div>

                    <div className="card p-6">
                        <h4 className="text-xs font-black text-zinc-600 uppercase tracking-[0.2em] mb-4">System Status</h4>
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-zinc-400">Map Resolution</span>
                            <span className="text-zinc-100 font-mono">1:1000</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-zinc-400">Precision</span>
                            <span className="text-blue-500 font-bold">Standard</span>
                        </div>
                    </div>
                </div>

                {/* Map Container */}
                <div className="lg:col-span-3">
                    <div className="card overflow-hidden shadow-2xl relative border-zinc-800 ring-1 ring-zinc-800">
                        <div className="aspect-[16/10] lg:aspect-auto h-[600px] w-full bg-zinc-900 border border-transparent">
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight="0"
                                marginWidth="0"
                                title="ASTU Campus Navigation"
                                src="https://www.openstreetmap.org/export/embed.html?bbox=39.2783%2C8.5524%2C39.3083%2C8.5724&amp;layer=mapnik&amp;marker=8.5624%2C39.2933"
                                className="grayscale-[80%] invert-[90%] hue-rotate-180 opacity-80 hover:grayscale-0 hover:invert-0 hover:opacity-100 transition-all duration-700 font-sans"
                            />
                        </div>

                        {/* Map Overlay Tools */}
                        <div className="absolute bottom-6 right-6 flex flex-col gap-3">
                            <a
                                href="https://www.google.com/maps?q=Adama+Science+and+Technology+University"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                <HiOutlineMap className="w-5 h-5" />
                                Fullscreen Satellite
                            </a>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between px-2">
                        <p className="text-xs font-medium text-zinc-500">Coordinate Reference: 8.5624° N, 39.2933° E</p>
                        <span className="text-[10px] font-bold text-zinc-700 uppercase tracking-widest">ASTU-SIS GEOSPATIAL ENGINE</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
