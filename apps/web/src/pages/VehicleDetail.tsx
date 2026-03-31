
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ComparisonTable from '@/components/ComparisonTable';
import ImageGallery from '@/components/ImageGallery';
import { Button } from '@/components/ui/button';
import carData from '@/data/carData';

const VehicleDetail = () => {
  const { carName } = useParams();
  const navigate = useNavigate();
  const car = carData.find(c => c.id === carName);

  if (!car) {
    return (
      <>
        <Helmet>
          <title>Vehicle not found - Prestige Motors</title>
        </Helmet>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Vehicle not found</h1>
            <Button onClick={() => navigate('/vehicles')} className="mt-4">
              Back to collection
            </Button>
          </div>
          <Footer />
        </div>
      </>
    );
  }

  const baseSpec = car.modifications[0];

  return (
    <>
      <Helmet>
        <title>{`${car.name} - Prestige Motors`}</title>
        <meta name="description" content={car.description} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              variant="ghost"
              onClick={() => navigate('/vehicles')}
              className="mb-8 text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to collection
            </Button>

            {/* Image Gallery */}
            <div className="mb-12">
              <ImageGallery images={car.images} />
            </div>

            {/* Vehicle Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="lg:col-span-2">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  {car.name}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {car.description}
                </p>

                <div className="luxury-card p-6">
                  <h2 className="text-2xl font-semibold text-foreground mb-6 text-balance">
                    Technical specifications
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
                        Engine type
                      </span>
                      <span className="text-base text-foreground font-medium">
                        {car.engineType}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
                        Dimensions
                      </span>
                      <span className="text-base text-foreground font-medium">
                        {car.dimensions}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
                        Weight
                      </span>
                      <span className="text-base text-foreground font-medium">
                        {car.weight}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
                        Available variants
                      </span>
                      <span className="text-base text-foreground font-medium">
                        {car.modifications.length} configurations
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="luxury-card p-6 h-fit">
                <h3 className="text-xl font-semibold text-foreground mb-6 text-balance">
                  Key highlights
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-sm text-muted-foreground">Power output</span>
                    <span className="text-base font-semibold text-foreground">
                      {baseSpec.power} kW
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-sm text-muted-foreground">Torque</span>
                    <span className="text-base font-semibold text-foreground">
                      {baseSpec.torque} Nm
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-sm text-muted-foreground">0-100 km/h</span>
                    <span className="text-base font-semibold text-foreground">
                      {baseSpec.acceleration}s
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-sm text-muted-foreground">Range</span>
                    <span className="text-base font-semibold text-foreground">
                      {baseSpec.range} km
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Battery capacity</span>
                    <span className="text-base font-semibold text-foreground">
                      {baseSpec.batteryCapacity} kWh
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <ComparisonTable modifications={car.modifications} />
          </motion.div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default VehicleDetail;
