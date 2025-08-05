import React, { useState } from 'react';
import JourneyForm from './components/JourneyForm';
import FareTable from './components/FareTable';
import { Journey, FareCalculationResult } from './types';
import './App.css';

function App() {
  const [result, setResult] = useState<FareCalculationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculateFares = async (journeys: Journey[]) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://127.0.0.1:5000/api/calculate-fare', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ journeys }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to calculate fares');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>PearlCard Fare System</h1>
      </header>
      <main>
        <JourneyForm onSubmit={calculateFares} loading={loading} />
        {error && <div className="error-message">{error}</div>}
        <FareTable result={result} />
      </main>
    </div>
  );
}

export default App;
