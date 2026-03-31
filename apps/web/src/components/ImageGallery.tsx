
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const COLORS = [
  { id: 'all', name: 'All Colors', hex: null },
  { id: 'Cloud Grey', name: 'Cloud Grey', hex: 'var(--color-cloud-grey)' },
  { id: 'Beige White', name: 'Beige White', hex: 'var(--color-beige-white)' },
  { id: 'Smoke Grey', name: 'Smoke Grey', hex: 'var(--color-smoke-grey)' }
];

const ImageGallery = ({ images = [] }) => {
  const [selectedColor, setSelectedColor] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredImages = useMemo(() => {
    if (selectedColor === 'all') return images;
    return images.filter(img => img.color === selectedColor);
  }, [images, selectedColor]);

  const handleColorChange = (colorId) => {
    setSelectedColor(colorId);
    setActiveIndex(0);
  };

  if (!images || images.length === 0) return null;

  const activeImage = filteredImages[activeIndex] || filteredImages[0];

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Color Selection */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar w-full sm:w-auto pb-2 sm:pb-0">
          {COLORS.map((color) => (
            <button
              key={color.id}
              onClick={() => handleColorChange(color.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200 whitespace-nowrap",
                selectedColor === color.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
              )}
            >
              {color.hex && (
                <span
                  className="w-4 h-4 rounded-full border border-border/50 shadow-sm"
                  style={{ backgroundColor: color.hex }}
                />
              )}
              <span className="text-sm font-medium">{color.name}</span>
            </button>
          ))}
        </div>
        <div className="text-sm font-medium text-muted-foreground">
          Showing: <span className="text-foreground">{selectedColor === 'all' ? 'All Colors' : selectedColor}</span>
        </div>
      </div>

      {/* Main Image Display */}
      <div className="luxury-card overflow-hidden relative aspect-[16/9] sm:aspect-[21/9] bg-muted">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage.url}
            src={activeImage.url}
            alt={activeImage.description}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full h-full object-cover absolute inset-0"
          />
        </AnimatePresence>
      </div>

      {/* Thumbnail Carousel */}
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 snap-x">
        {filteredImages.map((img, idx) => (
          <button
            key={`${img.url}-${idx}`}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "relative flex-shrink-0 w-32 sm:w-40 aspect-video rounded-xl overflow-hidden transition-all duration-200 snap-start",
              activeIndex === idx
                ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                : "opacity-60 hover:opacity-100"
            )}
          >
            <img
              src={img.url}
              alt={`Thumbnail ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
