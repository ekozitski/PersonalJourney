# PearlCard Fare Calculation System

A flexible solution for calculating metro fares based on zone-based pricing, built with Python Flask backend and React TypeScript frontend.

## Project Structure

```
pearlcard-system/
├── backend/          # Python Flask API
│   ├── app.py        # Main Flask application
│   ├── fare_calculator.py  # Fare calculation engine
│   └── requirements.txt    # Python dependencies
├── frontend/         # React TypeScript app
│   ├── src/
│   │   ├── components/
│   │   │   ├── JourneyForm.tsx
│   │   │   └── FareTable.tsx
│   │   ├── types.ts
│   │   ├── App.tsx
│   │   └── App.css
│   └── package.json
└── README.md
```

## Features

### Backend
- RESTful API for fare calculation
- Flexible zone-based pricing system
- Input validation and error handling
- Support for up to 20 journeys per day
- Modular design for easy extension

### Frontend
- User-friendly form for journey input
- Dynamic addition/removal of journeys (max 20)
- Real-time fare calculation display
- Responsive table showing journey details and costs
- Error handling and loading states

## Zone Pricing Matrix

| From Zone | To Zone | Fare (cents) |
|-----------|---------|--------------|
| 1         | 1       | 40           |
| 1         | 2       | 55           |
| 1         | 3       | 65           |
| 2         | 2       | 35           |
| 2         | 3       | 45           |
| 3         | 3       | 30           |

*Note: Fares are symmetric (e.g., Zone 2 to Zone 1 costs the same as Zone 1 to Zone 2)*

## Getting Started

### Prerequisites
- Python 3.7+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the Flask server:
```bash
python app.py
```

The API will be available at `http://127.0.0.1:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## API Endpoints

### POST /api/calculate-fare
Calculate fares for daily journeys.

**Request Body:**
```json
{
  "journeys": [
    {
      "from_zone": 1,
      "to_zone": 2,
      "description": "Home to Work"
    }
  ]
}
```

**Response:**
```json
{
  "journeys": [
    {
      "from_zone": 1,
      "to_zone": 2,
      "fare": 55,
      "description": "Home to Work"
    }
  ],
  "total_fare": 55
}
```

### GET /api/health
Health check endpoint.

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Add up to 20 journeys using the form
4. Select from/to zones for each journey
5. Optionally add descriptions for journeys
6. Click "Calculate Fares" to see results
7. View individual journey costs and total daily fare

## Extensibility

The system is designed for easy extension:

- **New Zones**: Add entries to the `fare_matrix` in `fare_calculator.py`
- **New Pricing Rules**: Modify the `FareCalculator` class
- **Additional Features**: Add new API endpoints in `app.py`
- **UI Enhancements**: Extend React components in the frontend

## Testing

Start both servers and test with sample data:

**Sample Journey Data:**
```json
{
  "journeys": [
    {"from_zone": 1, "to_zone": 2, "description": "Morning commute"},
    {"from_zone": 2, "to_zone": 1, "description": "Evening return"},
    {"from_zone": 1, "to_zone": 3, "description": "Airport trip"}
  ]
}
```

Expected total: 175 cents (55 + 55 + 65)