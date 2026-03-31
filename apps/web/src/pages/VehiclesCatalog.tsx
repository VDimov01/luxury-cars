import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VehicleCard from '@/components/VehicleCard';
import CatalogFilters from '@/components/CatalogFilters';
import carData from '@/data/carData';
import { useVehicleStore } from '@/store/useVehicleStore';
import { Button } from '@/components/ui/button';

const VehiclesCatalog = () => {
  const { brandFilter, visibleCount, loadMore } = useVehicleStore();

  const filteredCars = carData.filter(car => {
    if (brandFilter === 'All') return true;
    return car.name.toLowerCase().includes(brandFilter.toLowerCase());
  });

  const displayedCars = filteredCars.slice(0, visibleCount);
  const hasMore = visibleCount < filteredCars.length;

  return (
    <>
      <Helmet>
        <title>Our luxury collection - Prestige Motors</title>
        <meta name="description" content="Browse our exclusive collection of premium Chinese electric and hybrid vehicles from BYD, Zeekr, and Avatr." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
              Our luxury collection
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover our carefully curated selection of premium electric and hybrid vehicles. Each model represents the pinnacle of Chinese automotive innovation and craftsmanship.
            </p>
          </motion.div>

          <CatalogFilters />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <VehicleCard car={car} />
              </motion.div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 text-center">
              <Button onClick={loadMore} size="lg" variant="outline" className="rounded-full px-8">
                Load More
              </Button>
            </div>
          )}
          {filteredCars.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No vehicles found matching the selected criteria.
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default VehiclesCatalog;