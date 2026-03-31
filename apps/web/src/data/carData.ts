import { Car } from '@/types/car';

const carData: Car[] = [
  {
    id: 'byd-sealion-06-dmi',
    name: 'BYD Sealion 06 DM-i',
    image: 'https://images.unsplash.com/photo-1686562472684-f305deb11c92',
    description: 'A sophisticated plug-in hybrid SUV combining electric efficiency with extended range capability. The Sealion 06 DM-i represents BYD\'s commitment to versatile luxury mobility.',
    engineType: 'Plug-in Hybrid (PHEV)',
    dimensions: '4,830 × 1,925 × 1,620 mm',
    weight: '1,847 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Standard',
        power: 145,
        torque: 325,
        acceleration: 8.2,
        range: 1180,
        batteryCapacity: 18.3,
        priceTier: 'Entry Premium'
      },
      {
        variant: 'Premium',
        power: 160,
        torque: 340,
        acceleration: 7.8,
        range: 1240,
        batteryCapacity: 18.3,
        priceTier: 'Mid Premium'
      },
      {
        variant: 'Elite',
        power: 180,
        torque: 360,
        acceleration: 7.3,
        range: 1280,
        batteryCapacity: 21.5,
        priceTier: 'Top Premium'
      }
    ]
  },
  {
    id: 'byd-sealion-07-dmi',
    name: 'BYD Sealion 07 DM-i',
    image: 'https://images.unsplash.com/photo-1696843305152-cdf47cc071c0',
    description: 'The flagship hybrid SUV offering exceptional space and advanced technology. With its commanding presence and refined powertrain, the Sealion 07 DM-i delivers premium family mobility.',
    engineType: 'Plug-in Hybrid (PHEV)',
    dimensions: '4,980 × 1,945 × 1,680 mm',
    weight: '2,015 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Comfort',
        power: 160,
        torque: 340,
        acceleration: 8.5,
        range: 1210,
        batteryCapacity: 18.3,
        priceTier: 'Premium'
      },
      {
        variant: 'Luxury',
        power: 197,
        torque: 380,
        acceleration: 7.6,
        range: 1270,
        batteryCapacity: 21.5,
        priceTier: 'Luxury'
      },
      {
        variant: 'Flagship',
        power: 220,
        torque: 420,
        acceleration: 6.9,
        range: 1320,
        batteryCapacity: 21.5,
        priceTier: 'Ultra Luxury'
      }
    ]
  },
  {
    id: 'byd-seal-06',
    name: 'BYD Seal 06',
    image: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399',
    description: 'A pure electric sedan that redefines performance and efficiency. The Seal 06 combines sleek aerodynamics with cutting-edge battery technology for an exhilarating driving experience.',
    engineType: 'Pure Electric (BEV)',
    dimensions: '4,800 × 1,875 × 1,460 mm',
    weight: '1,785 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Standard Range',
        power: 150,
        torque: 310,
        acceleration: 7.5,
        range: 520,
        batteryCapacity: 61.4,
        priceTier: 'Premium EV'
      },
      {
        variant: 'Long Range',
        power: 230,
        torque: 360,
        acceleration: 5.9,
        range: 700,
        batteryCapacity: 82.5,
        priceTier: 'Premium Plus'
      },
      {
        variant: 'Performance',
        power: 390,
        torque: 670,
        acceleration: 3.8,
        range: 650,
        batteryCapacity: 82.5,
        priceTier: 'Performance'
      }
    ]
  },
  {
    id: 'zeekr-7x',
    name: 'Zeekr 7X',
    image: 'https://images.unsplash.com/photo-1560657100-1b31800000e5',
    description: 'Zeekr\'s intelligent electric SUV featuring advanced autonomous driving capabilities and premium craftsmanship. The 7X represents the future of connected mobility.',
    engineType: 'Pure Electric (BEV)',
    dimensions: '4,825 × 1,930 × 1,656 mm',
    weight: '2,035 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Comfort',
        power: 310,
        torque: 440,
        acceleration: 5.8,
        range: 605,
        batteryCapacity: 75.0,
        priceTier: 'Luxury EV'
      },
      {
        variant: 'Performance',
        power: 475,
        torque: 710,
        acceleration: 3.7,
        range: 580,
        batteryCapacity: 75.0,
        priceTier: 'Performance Luxury'
      },
      {
        variant: 'Long Range',
        power: 310,
        torque: 440,
        acceleration: 5.8,
        range: 780,
        batteryCapacity: 100.0,
        priceTier: 'Extended Range'
      }
    ]
  },
  {
    id: 'zeekr-9x',
    name: 'Zeekr 9X',
    image: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163',
    description: 'The ultimate luxury electric MPV designed for discerning families. With spacious three-row seating and first-class amenities, the 9X redefines premium people moving.',
    engineType: 'Pure Electric (BEV)',
    dimensions: '5,209 × 2,024 × 1,856 mm',
    weight: '2,615 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Luxury',
        power: 310,
        torque: 450,
        acceleration: 6.2,
        range: 702,
        batteryCapacity: 108.0,
        priceTier: 'Luxury MPV'
      },
      {
        variant: 'Executive',
        power: 475,
        torque: 710,
        acceleration: 4.3,
        range: 680,
        batteryCapacity: 108.0,
        priceTier: 'Executive Class'
      },
      {
        variant: 'Flagship',
        power: 475,
        torque: 710,
        acceleration: 4.3,
        range: 822,
        batteryCapacity: 140.0,
        priceTier: 'Ultra Luxury'
      }
    ]
  },
  {
    id: 'avatr-11',
    name: 'Avatr 11',
    image: 'https://images.unsplash.com/photo-1686910441714-b251d49b2c65',
    description: 'A revolutionary electric SUV born from the collaboration of Changan, Huawei, and CATL. The Avatr 11 delivers exceptional performance with intelligent technology integration.',
    engineType: 'Pure Electric (BEV)',
    dimensions: '4,880 × 1,970 × 1,601 mm',
    weight: '2,240 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Standard',
        power: 230,
        torque: 370,
        acceleration: 6.6,
        range: 555,
        batteryCapacity: 90.4,
        priceTier: 'Premium Tech'
      },
      {
        variant: 'Long Range',
        power: 230,
        torque: 370,
        acceleration: 6.6,
        range: 680,
        batteryCapacity: 116.8,
        priceTier: 'Extended Tech'
      },
      {
        variant: 'Performance',
        power: 425,
        torque: 650,
        acceleration: 3.9,
        range: 600,
        batteryCapacity: 90.4,
        priceTier: 'Performance Tech'
      }
    ]
  },
  {
    id: 'avatr-12',
    name: 'Avatr 12',
    image: 'https://images.unsplash.com/photo-1686562472684-f305deb11c92',
    description: 'An elegant electric sedan that combines stunning design with cutting-edge technology. The Avatr 12 offers a refined driving experience with advanced intelligent features.',
    engineType: 'Pure Electric (BEV)',
    dimensions: '5,020 × 1,999 × 1,460 mm',
    weight: '2,270 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Luxury',
        power: 230,
        torque: 370,
        acceleration: 6.7,
        range: 650,
        batteryCapacity: 94.5,
        priceTier: 'Luxury Sedan'
      },
      {
        variant: 'Ultra',
        power: 230,
        torque: 370,
        acceleration: 6.7,
        range: 700,
        batteryCapacity: 116.8,
        priceTier: 'Ultra Luxury'
      },
      {
        variant: 'Performance',
        power: 578,
        torque: 650,
        acceleration: 3.9,
        range: 650,
        batteryCapacity: 94.5,
        priceTier: 'Performance Luxury'
      }
    ]
  },
  {
    id: 'byd-tang-dmi',
    name: 'BYD Tang DM-i',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738',
    description: 'BYD\'s flagship plug-in hybrid SUV offering seven-seat versatility with exceptional efficiency. The Tang DM-i combines spacious luxury with advanced hybrid technology.',
    engineType: 'Plug-in Hybrid (PHEV)',
    dimensions: '4,870 × 1,950 × 1,725 mm',
    weight: '2,180 kg',
    images: [
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Cloud Grey', description: 'Front quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Cloud Grey', description: 'Side profile in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Cloud Grey', description: 'Rear quarter view in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Cloud Grey', description: 'Interior detail in Cloud Grey' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Beige White', description: 'Front quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1666919643134-d97687c1826c', color: 'Beige White', description: 'Side profile in Beige White' },
      { url: 'https://images.unsplash.com/photo-1610470832703-95d40c3fad55', color: 'Beige White', description: 'Rear quarter view in Beige White' },
      { url: 'https://images.unsplash.com/photo-1672754502666-8cb492902182', color: 'Beige White', description: 'Interior detail in Beige White' },
      { url: 'https://images.unsplash.com/photo-1602103351137-ffb00dca5399', color: 'Smoke Grey', description: 'Front quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1686910441817-dd9e48ace163', color: 'Smoke Grey', description: 'Side profile in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1630955683120-b09d49ae5373', color: 'Smoke Grey', description: 'Rear quarter view in Smoke Grey' },
      { url: 'https://images.unsplash.com/photo-1620098908730-1f5876c5adb6', color: 'Smoke Grey', description: 'Interior detail in Smoke Grey' }
    ],
    modifications: [
      {
        variant: 'Premium',
        power: 160,
        torque: 325,
        acceleration: 8.5,
        range: 1050,
        batteryCapacity: 21.5,
        priceTier: 'Family Premium'
      },
      {
        variant: 'Flagship',
        power: 197,
        torque: 380,
        acceleration: 7.9,
        range: 1100,
        batteryCapacity: 21.5,
        priceTier: 'Family Luxury'
      },
      {
        variant: 'Ultimate',
        power: 220,
        torque: 420,
        acceleration: 7.3,
        range: 1150,
        batteryCapacity: 27.5,
        priceTier: 'Ultimate Luxury'
      }
    ]
  }
];

export default carData;
