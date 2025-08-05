import React, { useState } from 'react';
import { Journey } from '../types';

interface JourneyFormProps {
  onSubmit: (journeys: Journey[]) => void;
  loading: boolean;
}

const JourneyForm: React.FC<JourneyFormProps> = ({ onSubmit, loading }) => {
  const [journeys, setJourneys] = useState<Journey[]>([
    { from_zone: 1, to_zone: 1, description: '' }
  ]);

  const addJourney = () => {
    if (journeys.length < 20) {
      setJourneys([...journeys, { from_zone: 1, to_zone: 1, description: '' }]);
    }
  };

  const removeJourney = (index: number) => {
    if (journeys.length > 1) {
      setJourneys(journeys.filter((_, i) => i !== index));
    }
  };

  const updateJourney = (index: number, field: keyof Journey, value: string | number) => {
    const updated = [...journeys];
    updated[index] = { ...updated[index], [field]: value };
    setJourneys(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(journeys);
  };

  return (
    <div className="journey-form">
      <h2>PearlCard Fare Calculator</h2>
      <form onSubmit={handleSubmit}>
        {journeys.map((journey, index) => (
          <div key={index} className="journey-row">
            <div className="journey-inputs">
              <label>
                From Zone:
                <select
                  value={journey.from_zone}
                  onChange={(e) => updateJourney(index, 'from_zone', parseInt(e.target.value))}
                >
                  <option value={1}>Zone 1</option>
                  <option value={2}>Zone 2</option>
                  <option value={3}>Zone 3</option>
                </select>
              </label>
              <label>
                To Zone:
                <select
                  value={journey.to_zone}
                  onChange={(e) => updateJourney(index, 'to_zone', parseInt(e.target.value))}
                >
                  <option value={1}>Zone 1</option>
                  <option value={2}>Zone 2</option>
                  <option value={3}>Zone 3</option>
                </select>
              </label>
              <label>
                Description (optional):
                <input
                  type="text"
                  value={journey.description || ''}
                  onChange={(e) => updateJourney(index, 'description', e.target.value)}
                  placeholder="e.g., Home to Work"
                />
              </label>
              {journeys.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeJourney(index)}
                  className="remove-btn"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
        
        <div className="form-actions">
          {journeys.length < 20 && (
            <button type="button" onClick={addJourney} className="add-btn">
              Add Journey
            </button>
          )}
          <button type="submit" disabled={loading} className="calculate-btn">
            {loading ? 'Calculating...' : 'Calculate Fares'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JourneyForm;