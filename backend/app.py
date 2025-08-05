from flask import Flask, request, jsonify
from flask_cors import CORS

from fare_calculator import FareCalculator

app = Flask(__name__)
CORS(app, origins=['http://localhost:3000'], methods=['GET', 'POST', 'OPTIONS'], allow_headers=['Content-Type'], supports_credentials=True)

fare_calculator = FareCalculator()

@app.route('/api/calculate-fare', methods=['POST'])
def calculate_fare():
    try:
        data = request.get_json()
        journeys = data.get('journeys', [])
        
        if not journeys:
            return jsonify({'error': 'No journeys provided'}), 400
        
        if len(journeys) > 20:
            return jsonify({'error': 'Maximum 20 journeys allowed per day'}), 400
        
        for journey in journeys:
            if 'from_zone' not in journey or 'to_zone' not in journey:
                return jsonify({'error': 'Each journey must have from_zone and to_zone'}), 400
            
            if not isinstance(journey['from_zone'], int) or not isinstance(journey['to_zone'], int):
                return jsonify({'error': 'Zone values must be integers'}), 400
            
            if journey['from_zone'] < 1 or journey['to_zone'] < 1:
                return jsonify({'error': 'Zone values must be positive integers'}), 400
        
        result = fare_calculator.calculate_daily_fare(journeys)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)