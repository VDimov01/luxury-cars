import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useVehicleStore } from '@/store/useVehicleStore';

const BRANDS = ['All', 'BYD', 'Zeekr', 'Avatr'];

const CatalogFilters = () => {
  const { brandFilter, setBrandFilter } = useVehicleStore();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap items-center justify-center gap-4 mb-12"
    >
      {BRANDS.map(brand => (
        <Button
          key={brand}
          variant={brandFilter === brand ? 'default' : 'outline'}
          onClick={() => setBrandFilter(brand)}
          className={`rounded-full px-6 transition-all duration-300 ${
            brandFilter === brand 
              ? 'shadow-md scale-105' 
              : 'hover:border-primary/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          {brand}
        </Button>
      ))}
    </motion.div>
  );
};

export default CatalogFilters;
