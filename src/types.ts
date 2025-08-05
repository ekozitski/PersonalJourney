export interface Journey {
  from_zone: number;
  to_zone: number;
  description?: string;
}

export interface JourneyResult extends Journey {
  fare: number;
}

export interface FareCalculationResult {
  journeys: JourneyResult[];
  total_fare: number;
}