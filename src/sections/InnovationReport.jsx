import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ResponsiveContainer, RadialBarChart, RadialBar, Cell, Tooltip,
} from 'recharts';
import { innovationData } from '../lib/data';

const domainLabels = { social: 'Social', ecological: 'Écologique', technological: 'Technologique' };
const domainColors = { social: '#4A90D9', ecological: '#50C878', technological: '#D7C378' };

function TechBadgeCard({ data, isSelected, onClick }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border ${isSelected
                    ? 'shadow-2xl'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
            style={isSelected ? {
                background: `linear-gradient(135deg, ${data.color}15, ${data.color}05)`,
                border: `1px solid ${data.color}40`,
                boxShadow: `0 20px 60px ${data.color}20`,
            } : {}}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{data.icon}</div>
                <span
                    className="font-heading text-xs tracking-widest uppercase px-2 py-1 rounded-sm"
                    style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}30` }}
                >
                    {data.badge}
                </span>
            </div>

            <h3 className="font-display text-2xl font-bold mb-0.5" style={{ color: isSelected ? data.color : '#D7C378' }}>
                {data.title}
            </h3>
            <p className="font-heading text-xs tracking-widest text-white/40 uppercase mb-3">{data.subtitle}</p>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-4">{data.description}</p>

            {/* Stats */}
            <div className="space-y-1">
                {data.stats.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-body text-white/40">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: data.color }} />
                        {s}
                    </div>
                ))}
            </div>

            {/* Score bars */}
            <div className="mt-4 space-y-2">
                {Object.entries(data.scores).map(([key, val]) => (
                    <div key={key} className="space-y-0.5">
                        <div className="flex justify-between items-center">
                            <span className="font-heading text-xs text-white/40 tracking-widest uppercase">{domainLabels[key]}</span>
                            <span className="font-body text-xs" style={{ color: domainColors[key] }}>{val}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{ background: domainColors[key] }}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${val}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.2 }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 text-center">
                <span className="font-heading text-xs text-white/25 tracking-widest uppercase">
                    {isSelected ? '↑ Sélectionné' : 'Cliquer pour comparer'}
                </span>
            </div>
        </motion.div>
    );
}

// Prepare radar chart data
function getRadarData(selectedItems) {
    const domains = ['social', 'ecological', 'technological'];
    return domains.map((d) => ({
        domain: domainLabels[d],
        ...Object.fromEntries(
            selectedItems.map((item) => [item.title, item.scores[d]])
        ),
    }));
}

const RADAR_COLORS = ['#D7C378', '#50C878', '#4A90D9', '#E8507A'];

export default function InnovationReport() {
    const [selectedIds, setSelectedIds] = useState(['blockchain', 'hydrogen']);

    const toggleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : prev.length < 4
                    ? [...prev, id]
                    : prev
        );
    };

    const selectedItems = innovationData.filter((d) => selectedIds.includes(d.id));
    const radarData = getRadarData(selectedItems);

    return (
        <div className="relative py-24 px-6 bg-navy-dark overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* Background radial pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'radial-gradient(circle at 20% 80%, #D7C378 0%, transparent 40%), radial-gradient(circle at 80% 20%, #4A90D9 0%, transparent 40%)',
                }}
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
                        Section 04
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="section-title"
                    >
                        Innovation Report
                    </motion.h2>
                    <div className="gold-divider" />
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-body text-white/50 max-w-xl mx-auto"
                    >
                        Sélectionnez des technologies pour comparer leur impact sur le radar.
                    </motion.p>
                </div>

                {/* Tech Badge Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                    {innovationData.map((data, i) => (
                        <motion.div
                            key={data.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <TechBadgeCard
                                data={data}
                                isSelected={selectedIds.includes(data.id)}
                                onClick={() => toggleSelect(data.id)}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Impact Radar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card p-8"
                >
                    <div className="text-center mb-8">
                        <h3 className="font-heading text-sm tracking-[0.4em] uppercase text-gold mb-2">
                            Radar d'Impact Comparé
                        </h3>
                        <p className="font-body text-xs text-white/40">
                            {selectedItems.length === 0
                                ? 'Sélectionnez au moins une technologie'
                                : `Comparaison: ${selectedItems.map((d) => d.title).join(', ')}`}
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {selectedItems.length > 0 ? (
                            <motion.div
                                key={selectedIds.join(',')}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                            >
                                <ResponsiveContainer width="100%" height={380}>
                                    <RadarChart data={radarData} margin={{ top: 20, right: 40, bottom: 20, left: 40 }}>
                                        <PolarGrid stroke="rgba(255,255,255,0.08)" />
                                        <PolarAngleAxis
                                            dataKey="domain"
                                            tick={{ fill: 'rgba(255,255,255,0.6)', fontFamily: 'Oswald', fontSize: 12, letterSpacing: '0.1em' }}
                                        />
                                        <PolarRadiusAxis
                                            angle={90}
                                            domain={[0, 100]}
                                            tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9, fontFamily: 'Inter' }}
                                            axisLine={false}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                background: '#1D2228',
                                                border: '1px solid rgba(215,195,120,0.3)',
                                                borderRadius: 12,
                                                fontFamily: 'Oswald',
                                                fontSize: 12,
                                            }}
                                            formatter={(v, name) => [`${v}%`, name]}
                                        />
                                        {selectedItems.map((item, i) => (
                                            <Radar
                                                key={item.id}
                                                name={item.title}
                                                dataKey={item.title}
                                                stroke={RADAR_COLORS[i % RADAR_COLORS.length]}
                                                fill={RADAR_COLORS[i % RADAR_COLORS.length]}
                                                fillOpacity={0.12}
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </RadarChart>
                                </ResponsiveContainer>

                                {/* Legend */}
                                <div className="flex flex-wrap justify-center gap-6 mt-4">
                                    {selectedItems.map((item, i) => (
                                        <div key={item.id} className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ background: RADAR_COLORS[i % RADAR_COLORS.length] }}
                                            />
                                            <span className="font-heading text-xs tracking-widest text-white/60 uppercase">
                                                {item.title}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-64 flex items-center justify-center"
                            >
                                <p className="font-heading text-sm tracking-widest text-white/20 uppercase">
                                    Sélectionnez une technologie ci-dessus
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
