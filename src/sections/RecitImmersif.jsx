import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { recitData, timelineData } from '../lib/data';

function BeforeAfterCard({ story }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="group cursor-pointer"
            onClick={() => setFlipped(!flipped)}
        >
            {/* 3D flip container */}
            <div className="relative h-80 perspective-1000" style={{ perspective: '1000px' }}>
                <motion.div
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: 'spring', damping: 20 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="w-full h-full relative"
                >
                    {/* Front: Before */}
                    <div
                        className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 p-6 flex flex-col justify-between"
                        style={{
                            backfaceVisibility: 'hidden',
                            background: 'linear-gradient(135deg, rgba(29,34,40,0.9), rgba(15,19,24,0.95))',
                        }}
                    >
                        <div>
                            <div className="flex items-start justify-between mb-4">
                                <div className="text-4xl">{story.icon}</div>
                                <span className="font-heading text-xs tracking-widest uppercase px-2 py-1 rounded-sm bg-white/5 border border-white/10 text-white/40">
                                    Avant
                                </span>
                            </div>
                            <h3 className="font-display text-2xl font-bold text-gold mb-1">{story.title}</h3>
                            <div className="flex items-center gap-1 text-xs text-white/40 font-body mb-3">
                                <MapPin size={10} />
                                <span>{story.location}</span>
                            </div>
                            <p className="font-body text-sm text-white/60 leading-relaxed">{story.before.description}</p>
                        </div>
                        <div className="space-y-1">
                            {story.before.stats.map((s, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-white/40 font-body">
                                    <div className="w-1 h-1 rounded-full bg-white/20 flex-shrink-0" />
                                    {s}
                                </div>
                            ))}
                        </div>
                        {/* Flip hint */}
                        <div className="absolute bottom-3 right-4 flex items-center gap-1 text-xs text-white/25 font-heading tracking-widest">
                            <span>HÉRITAGE</span>
                            <ArrowRight size={10} />
                        </div>
                    </div>

                    {/* Back: After */}
                    <div
                        className="absolute inset-0 rounded-2xl overflow-hidden p-6 flex flex-col justify-between"
                        style={{
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                            background: `linear-gradient(135deg, ${story.color}18, ${story.color}08)`,
                            border: `1px solid ${story.color}30`,
                        }}
                    >
                        <div>
                            <div className="flex items-start justify-between mb-4">
                                <div className="text-4xl">{story.icon}</div>
                                <span
                                    className="font-heading text-xs tracking-widest uppercase px-2 py-1 rounded-sm"
                                    style={{ background: `${story.color}20`, color: story.color, border: `1px solid ${story.color}30` }}
                                >
                                    2024 →
                                </span>
                            </div>
                            <h3 className="font-display text-2xl font-bold mb-1" style={{ color: story.color }}>
                                {story.title}
                            </h3>
                            <p className="font-heading text-xs text-white/40 tracking-widest mb-3">{story.after.title}</p>
                            <p className="font-body text-sm text-white/70 leading-relaxed">{story.after.description}</p>
                        </div>
                        <div className="space-y-1">
                            {story.after.stats.map((s, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs font-body" style={{ color: `${story.color}80` }}>
                                    <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: story.color }} />
                                    {s}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
            {/* Tap hint */}
            <p className="text-center font-heading text-xs text-white/25 tracking-widest mt-2 uppercase">
                {flipped ? 'Cliquez pour revenir' : 'Cliquez pour l\'héritage'}
            </p>
        </motion.div>
    );
}

function Timeline() {
    return (
        <div className="mt-20">
            <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center font-heading text-sm tracking-[0.4em] uppercase text-gold/60 mb-10"
            >
                Chronologie de l'héritage
            </motion.h3>
            <div className="relative">
                {/* Center line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/10 via-gold/30 to-gold/10 -translate-x-1/2" />

                <div className="space-y-8">
                    {timelineData.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.5, delay: i * 0.07 }}
                            className={`flex items-center gap-4 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                        >
                            {/* Content */}
                            <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                <p className="font-heading text-xs tracking-widest text-gold/60 uppercase">{item.year}</p>
                                <p className="font-body text-sm text-white/70 mt-0.5">{item.event}</p>
                            </div>

                            {/* Dot */}
                            <div className="relative z-10 w-3 h-3 rounded-full bg-gold border-2 border-navy flex-shrink-0"
                                style={{ boxShadow: '0 0 10px rgba(215,195,120,0.5)' }} />

                            {/* Spacer */}
                            <div className="flex-1" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function RecitImmersif() {
    return (
        <div className="relative py-24 px-6 bg-navy overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

            {/* Subtle narrative pattern */}
            <div
                className="absolute inset-0 opacity-[0.015]"
                style={{
                    backgroundImage: 'radial-gradient(ellipse at center, #D7C378 0%, transparent 70%)',
                    backgroundSize: '400px 400px',
                    backgroundPosition: 'center center',
                }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-6">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-subtitle mb-3"
                    >
                        Section 03
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="section-title"
                    >
                        Récit Immersif
                    </motion.h2>
                    <div className="gold-divider" />
                </div>

                {/* Narrative intro */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <p className="font-display text-2xl text-cream/80 font-light leading-relaxed italic">
                        "Karim grandit en Seine-Saint-Denis. Il a regardé les grues s'élever,
                        le Centre Aquatique prendre forme, la Ligne 14 s'ouvrir. Les Jeux ne sont
                        pas passés à côté de lui — ils ont transformé son quotidien."
                    </p>
                    <p className="font-heading text-xs tracking-widest text-white/30 uppercase mt-4">
                        — Portrait composite, Seine-Saint-Denis 2024
                    </p>
                </motion.div>

                {/* Before/After cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    {recitData.map((story) => (
                        <BeforeAfterCard key={story.id} story={story} />
                    ))}
                </div>

                {/* Timeline */}
                <Timeline />
            </div>
        </div>
    );
}
