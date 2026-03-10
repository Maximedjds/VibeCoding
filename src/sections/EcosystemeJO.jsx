import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ecosystemeNodes } from '../lib/data';

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const nodeVariants = {
    hidden: { opacity: 0, scale: 0.7 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

function HexNode({ node, isActive, onClick }) {
    return (
        <motion.div
            variants={nodeVariants}
            className="flex flex-col items-center gap-3 cursor-pointer group"
            onClick={() => onClick(node)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
        >
            {/* Hexagon shape */}
            <div className="relative">
                <motion.div
                    className="hexagon w-28 h-32 md:w-32 md:h-36 flex flex-col items-center justify-center gap-1 transition-all duration-300"
                    style={{
                        background: isActive
                            ? `linear-gradient(135deg, ${node.color}55, ${node.color}22)`
                            : 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                        border: `2px solid ${isActive ? node.color : 'rgba(215,195,120,0.2)'}`,
                        boxShadow: isActive ? `0 0 30px ${node.color}40` : 'none',
                    }}
                    animate={{
                        boxShadow: isActive ? `0 0 40px ${node.color}50` : '0 0 0px transparent',
                    }}
                    transition={{ duration: 0.4 }}
                >
                    <span className="text-2xl md:text-3xl">{node.icon}</span>
                    <span
                        className="font-heading font-bold text-sm md:text-base tracking-widest"
                        style={{ color: isActive ? node.color : '#D7C378' }}
                    >
                        {node.label}
                    </span>
                </motion.div>

                {/* Active ring */}
                {isActive && (
                    <motion.div
                        className="hexagon absolute inset-0 pointer-events-none"
                        style={{ border: `2px solid ${node.color}80` }}
                        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 0.3, 0.8] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                )}
            </div>

            <span className="font-heading text-xs tracking-widest text-white/50 text-center group-hover:text-gold/70 transition-colors duration-200 max-w-[120px]">
                {node.role}
            </span>
        </motion.div>
    );
}

export default function EcosystemeJO() {
    const [activeNode, setActiveNode] = useState(ecosystemeNodes[2]); // COJO selected by default

    const handleClick = (node) => {
        setActiveNode(activeNode?.id === node.id ? null : node);
    };

    // Layout arrangement: top row (CIO), mid row (CNOSF, COJO, SOLIDEO), bottom (État)
    const topRow = ecosystemeNodes.filter((n) => n.id === 'cio');
    const midRow = ecosystemeNodes.filter((n) => ['cnosf', 'cojo', 'solideo'].includes(n.id));
    const bottomRow = ecosystemeNodes.filter((n) => n.id === 'etat');

    return (
        <div className="relative py-24 px-6 bg-navy overflow-hidden">
            {/* Background texture */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'radial-gradient(circle, #D7C378 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Section header */}
            <div className="text-center mb-16 relative z-10">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-subtitle mb-3"
                >
                    Section 01
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="section-title"
                >
                    L'Écosystème JO
                </motion.h2>
                <div className="gold-divider" />
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="font-body text-white/50 max-w-xl mx-auto"
                >
                    Cliquez sur un acteur pour explorer son rôle dans l'organisation des Jeux.
                </motion.p>
            </div>

            {/* Main content: hex grid + detail panel */}
            <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row items-start gap-12">
                {/* Hex Grid */}
                <div className="flex-1 flex flex-col items-center gap-6">
                    {/* Top row */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex justify-center"
                    >
                        {topRow.map((node) => (
                            <HexNode key={node.id} node={node} isActive={activeNode?.id === node.id} onClick={handleClick} />
                        ))}
                    </motion.div>

                    {/* Connector line */}
                    <div className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent" />

                    {/* Mid row */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex flex-wrap justify-center gap-4 md:gap-2"
                    >
                        {midRow.map((node) => (
                            <HexNode key={node.id} node={node} isActive={activeNode?.id === node.id} onClick={handleClick} />
                        ))}
                    </motion.div>

                    {/* Connector */}
                    <div className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent" />

                    {/* Bottom row */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex justify-center"
                    >
                        {bottomRow.map((node) => (
                            <HexNode key={node.id} node={node} isActive={activeNode?.id === node.id} onClick={handleClick} />
                        ))}
                    </motion.div>
                </div>

                {/* Detail Panel */}
                <div className="lg:w-80 xl:w-96 w-full">
                    <AnimatePresence mode="wait">
                        {activeNode ? (
                            <motion.div
                                key={activeNode.id}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -30 }}
                                transition={{ duration: 0.35 }}
                                className="gold-border-card p-6 sticky top-28"
                                style={{ borderColor: `${activeNode.color}40` }}
                            >
                                {/* Header */}
                                <div className="flex items-start gap-4 mb-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                                        style={{ background: `${activeNode.color}22`, border: `1px solid ${activeNode.color}40` }}
                                    >
                                        {activeNode.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-bold text-lg tracking-wider" style={{ color: activeNode.color }}>
                                            {activeNode.label}
                                        </h3>
                                        <p className="font-body text-xs text-white/50 mt-0.5">{activeNode.fullName}</p>
                                    </div>
                                </div>

                                {/* Role badge */}
                                <div
                                    className="inline-block px-3 py-1 rounded-sm font-heading text-xs tracking-widest uppercase mb-4"
                                    style={{ background: `${activeNode.color}20`, color: activeNode.color }}
                                >
                                    {activeNode.role}
                                </div>

                                {/* Description */}
                                <p className="font-body text-sm text-white/70 leading-relaxed mb-5">
                                    {activeNode.description}
                                </p>

                                {/* Details list */}
                                <ul className="space-y-2">
                                    {activeNode.details.map((detail, i) => (
                                        <li key={i} className="flex items-center gap-2 text-xs text-white/60 font-body">
                                            <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: activeNode.color }} />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>

                                {/* Connections */}
                                <div className="mt-5 pt-4 border-t border-white/10">
                                    <p className="font-heading text-xs tracking-widest text-white/30 uppercase mb-2">Connexions</p>
                                    <div className="flex flex-wrap gap-2">
                                        {activeNode.connections.map((connId) => {
                                            const connNode = ecosystemeNodes.find((n) => n.id === connId);
                                            return connNode ? (
                                                <button
                                                    key={connId}
                                                    onClick={() => handleClick(connNode)}
                                                    className="px-2 py-1 rounded-sm font-heading text-xs tracking-widest border transition-colors duration-200 hover:opacity-80"
                                                    style={{ borderColor: `${connNode.color}40`, color: connNode.color }}
                                                >
                                                    {connNode.label}
                                                </button>
                                            ) : null;
                                        })}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="glass-card p-8 text-center"
                            >
                                <div className="text-4xl mb-3">🔍</div>
                                <p className="font-heading text-sm tracking-widest text-white/40 uppercase">
                                    Sélectionnez un acteur
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
