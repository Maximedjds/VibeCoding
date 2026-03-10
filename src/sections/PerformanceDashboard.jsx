import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import { X, Trophy, TrendingDown, TrendingUp } from 'lucide-react';
import { marchandData } from '../lib/data';

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const d = payload[0].payload;
        const isWR = d.deltaWR === 0;
        return (
            <div className="bg-navy-dark border border-gold/30 rounded-xl p-4 shadow-2xl">
                <p className="font-heading text-gold text-sm tracking-wider">{d.event}</p>
                <p className="font-body text-xs text-white/60 mt-1">
                    {d.deltaPB > 0 ? '+' : ''}{d.deltaPB}s vs PB
                </p>
                {isWR && (
                    <p className="font-heading text-xs text-amber-300 mt-1 tracking-widest">🌍 WORLD RECORD</p>
                )}
            </div>
        );
    }
    return null;
};

function DetailModal({ event, onClose }) {
    if (!event) return null;
    const isWR = event.deltaWR === 0;
    const isNewWR = event.deltaPB < 0;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.8, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 30 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="bg-navy-light border border-gold/30 rounded-2xl p-8 max-w-md w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <p className="font-heading text-xs tracking-[0.3em] text-gold/60 uppercase mb-1">Détail · Léon Marchand</p>
                        <h3 className="font-display text-3xl text-gold font-bold">{event.event}</h3>
                        {isWR && (
                            <span className="inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-sm bg-amber-400/10 border border-amber-400/30 text-amber-300 font-heading text-xs tracking-widest">
                                🌍 RECORD DU MONDE
                            </span>
                        )}
                    </div>
                    <button onClick={onClose} className="text-white/30 hover:text-gold transition-colors p-1">
                        <X size={20} />
                    </button>
                </div>

                {/* Performance bars comparison */}
                <div className="space-y-4 mb-6">
                    {[
                        { label: 'Résultat JO 2024', value: event.result, highlight: true },
                        { label: 'Record Personnel', value: event.personalBest, highlight: false },
                        { label: 'Record du Monde', value: event.worldRecord, isWR },
                    ].map((row) => (
                        <div key={row.label} className="space-y-1">
                            <div className="flex justify-between items-center">
                                <span className="font-heading text-xs tracking-widest text-white/50 uppercase">{row.label}</span>
                                <span
                                    className={`font-display text-lg font-bold ${row.highlight ? 'text-gold' : row.isWR ? 'text-amber-300' : 'text-white/70'
                                        }`}
                                >
                                    {row.value}
                                </span>
                            </div>
                            <div className="h-px bg-white/10" />
                        </div>
                    ))}
                </div>

                {/* Delta indicator */}
                <div className={`flex items-center gap-3 p-4 rounded-xl ${isNewWR ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-orange-500/10 border border-orange-500/20'
                    }`}>
                    {isNewWR ? (
                        <TrendingDown className="text-emerald-400" size={24} />
                    ) : (
                        <TrendingUp className="text-orange-400" size={24} />
                    )}
                    <div>
                        <p className={`font-heading text-sm font-bold tracking-wider ${isNewWR ? 'text-emerald-400' : 'text-orange-400'}`}>
                            {event.deltaPB > 0 ? '+' : ''}{event.deltaPB}s par rapport au PB
                        </p>
                        <p className="font-body text-xs text-white/40 mt-0.5">{event.detail}</p>
                    </div>
                </div>

                {/* Gold medal */}
                <div className="mt-5 flex items-center justify-center gap-2">
                    <Trophy className="text-gold" size={16} />
                    <span className="font-heading text-xs text-gold/70 tracking-widest uppercase">Médaille d'Or · Paris 2024</span>
                    <Trophy className="text-gold" size={16} />
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function PerformanceDashboard() {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [hoveredBar, setHoveredBar] = useState(null);

    const chartData = marchandData.map((d) => ({
        ...d,
        barValue: Math.abs(d.deltaPB),
        // Adjust sign for visual - negative is better (faster)
    }));

    return (
        <div className="relative py-24 px-6 bg-navy-dark overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
            <div className="absolute inset-0 opacity-[0.02]"
                style={{ backgroundImage: 'linear-gradient(45deg, #D7C378 25%, transparent 25%, transparent 75%, #D7C378 75%), linear-gradient(45deg, #D7C378 25%, transparent 25%, transparent 75%, #D7C378 75%)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-subtitle mb-3"
                    >
                        Section 02
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="section-title"
                    >
                        Léon Marchand
                    </motion.h2>
                    <div className="gold-divider" />
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-body text-white/50 max-w-xl mx-auto"
                    >
                        4 médailles d'or · 3 records du monde · L'athlète des Jeux. Cliquez sur une barre pour le détail.
                    </motion.p>
                </div>

                {/* Stats highlight row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
                >
                    {marchandData.map((d) => (
                        <motion.button
                            key={d.id}
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedEvent(d)}
                            className={`p-4 rounded-xl text-left transition-all duration-300 border cursor-pointer ${d.deltaWR === 0
                                    ? 'bg-gold/10 border-gold/30 hover:border-gold/50'
                                    : 'bg-white/5 border-white/10 hover:border-gold/20'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-heading text-xs tracking-widest text-white/40 uppercase">{d.shortName}</span>
                                {d.deltaWR === 0 && <span className="text-sm">🌍</span>}
                            </div>
                            <div className="font-display text-2xl text-gold font-bold">{d.result}</div>
                            <div className={`font-body text-xs mt-1 ${d.deltaPB < 0 ? 'text-emerald-400' : 'text-orange-400'}`}>
                                {d.deltaPB > 0 ? '+' : ''}{d.deltaPB}s vs PB
                            </div>
                        </motion.button>
                    ))}
                </motion.div>

                {/* Bar Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-6 md:p-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-heading text-sm tracking-widest text-gold uppercase">Écart vs Record Personnel</h3>
                            <p className="font-body text-xs text-white/40 mt-1">Négatif = nouveau record (performance supérieure)</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-heading tracking-wider">
                            <div className="flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-sm bg-emerald-400" />
                                <span className="text-white/50">Record battu</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-sm bg-orange-400" />
                                <span className="text-white/50">En dessous du PB</span>
                            </div>
                        </div>
                    </div>

                    <ResponsiveContainer width="100%" height={320}>
                        <BarChart
                            data={marchandData}
                            margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                            onClick={(data) => {
                                if (data && data.activePayload) {
                                    setSelectedEvent(data.activePayload[0].payload);
                                }
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                            <XAxis
                                dataKey="shortName"
                                tick={{ fill: 'rgba(255,255,255,0.5)', fontFamily: 'Oswald', fontSize: 11, letterSpacing: '0.1em' }}
                                axisLine={{ stroke: 'rgba(215,195,120,0.2)' }}
                                tickLine={false}
                            />
                            <YAxis
                                tick={{ fill: 'rgba(255,255,255,0.5)', fontFamily: 'Inter', fontSize: 10 }}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(v) => `${v}s`}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(215,195,120,0.05)' }} />
                            <ReferenceLine y={0} stroke="rgba(215,195,120,0.4)" strokeDasharray="4 4" />
                            <Bar
                                dataKey="deltaPB"
                                radius={[4, 4, 0, 0]}
                                maxBarSize={80}
                                cursor="pointer"
                                onMouseEnter={(_, index) => setHoveredBar(index)}
                                onMouseLeave={() => setHoveredBar(null)}
                            >
                                {marchandData.map((entry, index) => (
                                    <Cell
                                        key={entry.id}
                                        fill={entry.deltaPB < 0 ? '#6ee7b7' : '#fb923c'}
                                        opacity={hoveredBar === null || hoveredBar === index ? 1 : 0.4}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>

                    <p className="text-center font-body text-xs text-white/30 mt-2">
                        ↑ Cliquez sur une barre pour voir le détail complet
                    </p>
                </motion.div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedEvent && (
                    <DetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
                )}
            </AnimatePresence>
        </div>
    );
}
