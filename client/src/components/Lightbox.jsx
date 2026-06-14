import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Lightbox.css';

export default function Lightbox({ items, initialIndex = 0, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const item = items[index];
  const isVideo = item?.includes('.mp4') || item?.includes('video');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setIndex((i) => (i > 0 ? i - 1 : items.length - 1));
      if (e.key === 'ArrowRight') setIndex((i) => (i < items.length - 1 ? i + 1 : 0));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [items.length, onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
          <FiX />
        </button>
        {items.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => { e.stopPropagation(); setIndex((i) => (i > 0 ? i - 1 : items.length - 1)); }}
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => { e.stopPropagation(); setIndex((i) => (i < items.length - 1 ? i + 1 : 0)); }}
            >
              <FiChevronRight />
            </button>
          </>
        )}
        <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
          {isVideo ? (
            <video src={item} controls autoPlay />
          ) : (
            <img src={item} alt="" />
          )}
        </div>
        <span className="lightbox__counter">{index + 1} / {items.length}</span>
      </motion.div>
    </AnimatePresence>
  );
}
