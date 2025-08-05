class FareCalculator:
    def __init__(self):
        self.fare_matrix = {
            (1, 1): 40,
            (1, 2): 55,
            (2, 1): 55,
            (1, 3): 65,
            (3, 1): 65,
            (2, 2): 35,
            (2, 3): 45,
            (3, 2): 45,
            (3, 3): 30
        }
    
    def calculate_fare(self, from_zone, to_zone):
        return self.fare_matrix.get((from_zone, to_zone), 0)
    
    def calculate_daily_fare(self, journeys):
        results = []
        total_fare = 0
        
        for journey in journeys:
            from_zone = journey['from_zone']
            to_zone = journey['to_zone']
            fare = self.calculate_fare(from_zone, to_zone)
            
            journey_result = {
                'from_zone': from_zone,
                'to_zone': to_zone,
                'fare': fare,
                **{k: v for k, v in journey.items() if k not in ['from_zone', 'to_zone']}
            }
            
            results.append(journey_result)
            total_fare += fare
        
        return {
            'journeys': results,
            'total_fare': total_fare
        }