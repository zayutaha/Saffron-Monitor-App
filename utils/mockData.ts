export type SensorReading = {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  calcium: number;
  magnesium: number;
  temperature: number;
  humidity: number;
  ec: number;
  soilMoisture: number;
  soilPH: number;
  timestamp: Date;
};

export type GrowthStage = 'vegetative' | 'flowering' | 'dormancy';

export type SensorStatus = 'optimal' | 'high' | 'low';

export type Alert = {
  id: string;
  parameter: string;
  type: 'critical' | 'warning';
  message: string;
  timestamp: Date;
  resolved: boolean;
};

const IDEAL_RANGES = {
  nitrogen: { min: 30, max: 50, unit: 'ppm' },
  phosphorus: { min: 20, max: 40, unit: 'ppm' },
  potassium: { min: 150, max: 200, unit: 'ppm' },
  calcium: { min: 100, max: 300, unit: 'ppm' },
  magnesium: { min: 50, max: 100, unit: 'ppm' },
  temperature: { min: 14, max: 20, unit: '°C' },
  humidity: { min: 50, max: 60, unit: '%' },
  ec: { min: 1.0, max: 1.5, unit: 'dS/m' },
  soilMoisture: { min: 40, max: 70, unit: '%' },
  soilPH: { min: 6.0, max: 7.0, unit: '' },
};

export const getIdealRange = (parameter: keyof typeof IDEAL_RANGES) => {
  return IDEAL_RANGES[parameter];
};

export const getSensorStatus = (
  value: number,
  parameter: keyof typeof IDEAL_RANGES
): SensorStatus => {
  const range = IDEAL_RANGES[parameter];
  if (value >= range.min && value <= range.max) return 'optimal';
  if (value > range.max) return 'high';
  return 'low';
};

export const getGrowthStage = (temperature: number): GrowthStage => {
  if (temperature >= 23 && temperature <= 27) return 'flowering';
  if (temperature >= 25 && temperature <= 30) return 'dormancy';
  return 'vegetative';
};

export const generateMockReading = (): SensorReading => {
  return {
    nitrogen: 35 + Math.random() * 15,
    phosphorus: 25 + Math.random() * 15,
    potassium: 165 + Math.random() * 30,
    calcium: 180 + Math.random() * 40,
    magnesium: 70 + Math.random() * 20,
    temperature: 16 + Math.random() * 6,
    humidity: 53 + Math.random() * 8,
    ec: 1.1 + Math.random() * 0.4,
    soilMoisture: 55 + Math.random() * 15,
    soilPH: 6.3 + Math.random() * 0.6,
    timestamp: new Date(),
  };
};

export const generateHistoricalData = (
  days: number = 7
): SensorReading[] => {
  const data: SensorReading[] = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    for (let hour = 0; hour < 24; hour += 3) {
      const timestamp = new Date(date);
      timestamp.setHours(hour);
      
      data.push({
        ...generateMockReading(),
        timestamp,
      });
    }
  }
  
  return data;
};

export const calculateFieldHealthScore = (reading: SensorReading): number => {
  const parameters = [
    'nitrogen',
    'phosphorus',
    'potassium',
    'calcium',
    'magnesium',
    'temperature',
    'humidity',
    'ec',
    'soilMoisture',
  ] as const;
  
  let totalScore = 0;
  
  parameters.forEach((param) => {
    const status = getSensorStatus(reading[param], param);
    if (status === 'optimal') totalScore += 100;
    else if (status === 'high' || status === 'low') totalScore += 60;
  });
  
  return Math.round(totalScore / parameters.length);
};

export const generateAlerts = (reading: SensorReading): Alert[] => {
  const alerts: Alert[] = [];
  
  if (reading.ec > 1.8) {
    alerts.push({
      id: '1',
      parameter: 'EC',
      type: 'critical',
      message: 'High salinity detected. May stunt growth.',
      timestamp: new Date(),
      resolved: false,
    });
  }
  
  if (reading.humidity > 65) {
    alerts.push({
      id: '2',
      parameter: 'Humidity',
      type: 'warning',
      message: 'High humidity may lead to fungal infections.',
      timestamp: new Date(),
      resolved: false,
    });
  }
  
  if (reading.nitrogen > 55) {
    alerts.push({
      id: '3',
      parameter: 'Nitrogen',
      type: 'warning',
      message: 'High nitrogen may prioritize vegetative growth over flowers.',
      timestamp: new Date(),
      resolved: false,
    });
  }
  
  return alerts;
};
