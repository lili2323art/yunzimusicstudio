/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Artist } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ArtistCardProps {
  artist: Artist;
  onClick: () => void;
  jumpHint?: string;
  onClose?: () => void; // for the modal version
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist, onClick, jumpHint, onClose }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  // If this is the modal version (has onClose), use different layout
  if (onClose) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-[#1a1b3b] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 bg-black/50 text-white/50 hover:text-white rounded-full transition-colors"
          >
            <ArrowUpRight className="w-6 h-6 rotate-45" />
          </button>

          {/* Left Side: Image */}
          <div className="w-full md:w-1/2 h-[300px] md:h-auto overflow-hidden">
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Right Side: content - Scrollable */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-brand-highlight px-3 py-1 bg-brand-highlight/10">
                {artist.day}
              </span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase text-white mb-2 leading-tight tracking-tighter">
              {artist.name}
            </h2>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-highlight mb-8">
              {artist.genre}
            </p>

            <div className="space-y-6 text-gray-300 leading-relaxed font-light">
              <p className="text-lg text-white font-medium italic border-l-2 border-brand-highlight pl-4">
                {artist.description}
              </p>

              <div className="text-sm md:text-base whitespace-pre-line opacity-90 pb-10">
                {artist.tooltip}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="group relative h-[450px] md:h-[600px] w-full overflow-hidden border border-white/10 bg-black cursor-pointer shadow-lg hover:shadow-sky-500/20 transition-all duration-500"
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      animate="rest"
      data-hover="true"
      onClick={onClick}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Image Background with Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={artist.image}
          alt={artist.name}
          className="h-full w-full object-cover grayscale will-change-transform"
          variants={{
            rest: { scale: 1, opacity: 0.5, filter: 'grayscale(100%)' },
            hover: { scale: 1.05, opacity: 0.8, filter: 'grayscale(0%)' }
          }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
      </div>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (artist.tooltip || jumpHint) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 left-4 right-4 z-20 bg-black/95 backdrop-blur-lg border border-brand-highlight/30 p-4 rounded-sm shadow-2xl pointer-events-none hidden md:block"
          >
            <div className="text-sm leading-relaxed text-white/90 whitespace-pre-line">
              {artist.tooltip}
            </div>
            {jumpHint && (
              <div className="mt-3 pt-3 border-t border-white/10 text-xs font-bold text-brand-highlight flex items-center justify-between uppercase tracking-widest">
                <span>{jumpHint}</span>
                <ArrowUpRight className="w-3 h-3" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay Info */}
      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between pointer-events-none">
        <div className="flex justify-between items-start">
          <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/60 border border-white/20 px-3 py-1 backdrop-blur-md bg-white/5">
            {artist.day}
          </span>
          <motion.div
            variants={{
              rest: { opacity: 0, scale: 0.8 },
              hover: { opacity: 1, scale: 1 }
            }}
            className="bg-brand-highlight text-black rounded-full p-3 shadow-[0_0_20px_rgba(79,183,179,0.5)]"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.div>
        </div>

        <div>
          <motion.div
            className="w-12 h-[1px] bg-brand-highlight mb-6"
            variants={{
              rest: { width: 48 },
              hover: { width: 100 }
            }}
          />
          <div className="overflow-hidden py-1">
            <motion.h3
              className="font-heading text-4xl md:text-5xl font-bold uppercase text-white tracking-tight will-change-transform drop-shadow-xl"
              variants={{
                rest: { y: 0 },
                hover: { y: -5 }
              }}
              transition={{ duration: 0.4 }}
            >
              {artist.name}
            </motion.h3>
          </div>
          <motion.p
            className="text-xs font-bold uppercase tracking-[0.3em] text-brand-highlight/80 mt-2 pl-1"
            variants={{
              rest: { opacity: 0.7, x: 0 },
              hover: { opacity: 1, x: 5 }
            }}
          >
            {artist.genre}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtistCard;