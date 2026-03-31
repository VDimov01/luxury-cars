export interface CarImage {
  url: string;
  color: string;
  description: string;
}

export interface Modification {
  variant: string;
  power: number;
  torque: number;
  acceleration: number;
  range: number;
  batteryCapacity: number;
  priceTier: string;
}

export interface Car {
  id: string;
  name: string;
  image: string;
  description: string;
  engineType: string;
  dimensions: string;
  weight: string;
  images: CarImage[];
  modifications: Modification[];
}
