import unittest
from fare_calculator import FareCalculator


class TestFareCalculator(unittest.TestCase):
    def setUp(self):
        self.calculator = FareCalculator()

    def test_single_zone_fares(self):
        """Test fares within the same zone"""
        self.assertEqual(self.calculator.calculate_fare(1, 1), 40)
        self.assertEqual(self.calculator.calculate_fare(2, 2), 35)
        self.assertEqual(self.calculator.calculate_fare(3, 3), 30)

    def test_cross_zone_fares(self):
        """Test fares between different zones"""
        self.assertEqual(self.calculator.calculate_fare(1, 2), 55)
        self.assertEqual(self.calculator.calculate_fare(2, 1), 55)
        self.assertEqual(self.calculator.calculate_fare(1, 3), 65)
        self.assertEqual(self.calculator.calculate_fare(3, 1), 65)
        self.assertEqual(self.calculator.calculate_fare(2, 3), 45)
        self.assertEqual(self.calculator.calculate_fare(3, 2), 45)

    def test_invalid_zone_combinations(self):
        """Test that invalid zone combinations return 0"""
        self.assertEqual(self.calculator.calculate_fare(4, 1), 0)
        self.assertEqual(self.calculator.calculate_fare(1, 4), 0)
        self.assertEqual(self.calculator.calculate_fare(0, 1), 0)

    def test_single_journey_calculation(self):
        """Test calculation for a single journey"""
        journeys = [{'from_zone': 1, 'to_zone': 2}]
        result = self.calculator.calculate_daily_fare(journeys)
        
        expected = {
            'journeys': [{'from_zone': 1, 'to_zone': 2, 'fare': 55}],
            'total_fare': 55
        }
        self.assertEqual(result, expected)

    def test_multiple_journeys_calculation(self):
        """Test calculation for multiple journeys"""
        journeys = [
            {'from_zone': 1, 'to_zone': 2},
            {'from_zone': 2, 'to_zone': 3},
            {'from_zone': 3, 'to_zone': 1}
        ]
        result = self.calculator.calculate_daily_fare(journeys)
        
        expected = {
            'journeys': [
                {'from_zone': 1, 'to_zone': 2, 'fare': 55},
                {'from_zone': 2, 'to_zone': 3, 'fare': 45},
                {'from_zone': 3, 'to_zone': 1, 'fare': 65}
            ],
            'total_fare': 165
        }
        self.assertEqual(result, expected)

    def test_journey_with_description(self):
        """Test that additional fields are preserved in the result"""
        journeys = [{'from_zone': 1, 'to_zone': 1, 'description': 'Home to Work'}]
        result = self.calculator.calculate_daily_fare(journeys)
        
        expected = {
            'journeys': [{'from_zone': 1, 'to_zone': 1, 'fare': 40, 'description': 'Home to Work'}],
            'total_fare': 40
        }
        self.assertEqual(result, expected)

    def test_empty_journeys_list(self):
        """Test calculation with empty journeys list"""
        result = self.calculator.calculate_daily_fare([])
        
        expected = {
            'journeys': [],
            'total_fare': 0
        }
        self.assertEqual(result, expected)

    def test_journeys_with_invalid_zones(self):
        """Test that journeys with invalid zones return 0 fare"""
        journeys = [
            {'from_zone': 1, 'to_zone': 4},
            {'from_zone': 0, 'to_zone': 1}
        ]
        result = self.calculator.calculate_daily_fare(journeys)
        
        expected = {
            'journeys': [
                {'from_zone': 1, 'to_zone': 4, 'fare': 0},
                {'from_zone': 0, 'to_zone': 1, 'fare': 0}
            ],
            'total_fare': 0
        }
        self.assertEqual(result, expected)


if __name__ == '__main__':
    unittest.main()