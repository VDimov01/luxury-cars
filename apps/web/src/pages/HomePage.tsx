import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Leaf, Award, Sparkles, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VehicleCard from '@/components/VehicleCard';
import { Button } from '@/components/ui/button';
import carData from '@/data/carData';

const HomePage = () => {
  const features = [
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Cutting-edge technology and intelligent systems that redefine the driving experience with advanced autonomous features and connectivity.'
    },
    {
      icon: Award,
      title: 'Performance',
      description: 'Exceptional power delivery and dynamic handling that delivers exhilarating acceleration while maintaining refined comfort and control.'
    },
    {
      icon: Sparkles,
      title: 'Luxury',
      description: 'Premium materials, meticulous craftsmanship, and attention to detail create an environment of sophisticated elegance and comfort.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Advanced electric and hybrid powertrains that combine environmental responsibility with uncompromising performance and range.'
    }
  ];

  const featuredCars = carData.filter(car => 
    ['byd-sealion-06-dmi', 'zeekr-7x', 'avatr-11'].includes(car.id)
  );

  return (
    <>
      <Helmet>
        <title>Prestige Motors - Luxury Chinese vehicles redefined</title>
        <meta name="description" content="Experience the future of automotive excellence with premium Chinese electric and hybrid vehicles from BYD, Zeekr, and Avatr." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1698358894561-551687f8e029"
              alt="Luxury electric vehicle in modern setting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 gradient-overlay"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance"
              style={{ letterSpacing: '-0.02em' }}
            >
              Luxury Chinese vehicles redefined
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-secondary mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Experience the pinnacle of electric and hybrid innovation with our curated collection of premium Chinese vehicles
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link to="/vehicles">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-2xl"
                >
                  Explore our collection
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Featured Vehicles Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  Featured vehicles
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Discover our most sought-after luxury electric and hybrid models, handpicked for their exceptional design and performance.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 md:mt-0"
              >
                <Link to="/vehicles">
                  <Button 
                    variant="outline" 
                    className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-xl px-6"
                  >
                    View all vehicles
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCars.map((car, index) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <VehicleCard car={car} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Introduction */}
        <section className="py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                The future of automotive excellence
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                At Prestige Motors, we specialize in bringing the finest Chinese electric and hybrid vehicles to discerning customers. Our carefully curated collection features premium models from BYD, Zeekr, and Avatr — brands that represent the cutting edge of automotive innovation, combining advanced technology with refined luxury.
              </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="luxury-card luxury-card-hover p-8"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-3 text-balance">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;