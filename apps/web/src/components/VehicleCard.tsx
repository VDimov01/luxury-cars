import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car } from '@/types/car';

interface VehicleCardProps {
  car: Car;
}

const VehicleCard = ({ car }: VehicleCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/vehicle/${car.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={handleClick}
      className="luxury-card luxury-card-hover cursor-pointer overflow-hidden group"
    >
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2 text-balance">
          {car.name}
        </h3>
        <p className="text-sm text-secondary mb-4 line-clamp-2">
          {car.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {car.engineType}
          </span>
          <span className="text-primary text-sm font-medium group-hover:translate-x-1 transition-transform duration-200">
            View Details →
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default VehicleCard;