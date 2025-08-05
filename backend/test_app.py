import unittest
import json
from app import app


class TestApp(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_health_check(self):
        """Test the health check endpoint"""
        response = self.app.get('/api/health')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertEqual(data['status'], 'healthy')

    def test_calculate_fare_valid_request(self):
        """Test calculate fare with valid request"""
        payload = {
            'journeys': [
                {'from_zone': 1, 'to_zone': 2},
                {'from_zone': 2, 'to_zone': 3}
            ]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertIn('journeys', data)
        self.assertIn('total_fare', data)
        self.assertEqual(len(data['journeys']), 2)
        self.assertEqual(data['total_fare'], 100)  # 55 + 45

    def test_calculate_fare_empty_journeys(self):
        """Test calculate fare with empty journeys list"""
        payload = {'journeys': []}
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'No journeys provided')

    def test_calculate_fare_no_journeys_key(self):
        """Test calculate fare with no journeys key"""
        payload = {}
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'No journeys provided')

    def test_calculate_fare_too_many_journeys(self):
        """Test calculate fare with more than 20 journeys"""
        journeys = [{'from_zone': 1, 'to_zone': 1} for _ in range(21)]
        payload = {'journeys': journeys}
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'Maximum 20 journeys allowed per day')

    def test_calculate_fare_missing_from_zone(self):
        """Test calculate fare with missing from_zone"""
        payload = {
            'journeys': [{'to_zone': 2}]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'Each journey must have from_zone and to_zone')

    def test_calculate_fare_missing_to_zone(self):
        """Test calculate fare with missing to_zone"""
        payload = {
            'journeys': [{'from_zone': 1}]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'Each journey must have from_zone and to_zone')

    def test_calculate_fare_non_integer_zones(self):
        """Test calculate fare with non-integer zone values"""
        payload = {
            'journeys': [{'from_zone': '1', 'to_zone': 2}]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'Zone values must be integers')

    def test_calculate_fare_negative_zones(self):
        """Test calculate fare with negative zone values"""
        payload = {
            'journeys': [{'from_zone': -1, 'to_zone': 2}]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'Zone values must be positive integers')

    def test_calculate_fare_zero_zones(self):
        """Test calculate fare with zero zone values"""
        payload = {
            'journeys': [{'from_zone': 0, 'to_zone': 2}]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertEqual(data['error'], 'Zone values must be positive integers')

    def test_calculate_fare_with_description(self):
        """Test calculate fare with journey descriptions"""
        payload = {
            'journeys': [
                {'from_zone': 1, 'to_zone': 2, 'description': 'Home to Work'},
                {'from_zone': 2, 'to_zone': 1, 'description': 'Work to Home'}
            ]
        }
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertEqual(data['journeys'][0]['description'], 'Home to Work')
        self.assertEqual(data['journeys'][1]['description'], 'Work to Home')

    def test_calculate_fare_invalid_json(self):
        """Test calculate fare with invalid JSON"""
        response = self.app.post('/api/calculate-fare',
                                data='invalid json',
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 500)

    def test_calculate_fare_maximum_valid_journeys(self):
        """Test calculate fare with exactly 20 journeys (maximum allowed)"""
        journeys = [{'from_zone': 1, 'to_zone': 1} for _ in range(20)]
        payload = {'journeys': journeys}
        response = self.app.post('/api/calculate-fare',
                                data=json.dumps(payload),
                                content_type='application/json')
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertEqual(len(data['journeys']), 20)
        self.assertEqual(data['total_fare'], 800)  # 20 * 40 cents


if __name__ == '__main__':
    unittest.main()