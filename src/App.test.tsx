import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Mock fetch globally
global.fetch = jest.fn();

describe('App', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  test('renders PearlCard Fare System title', () => {
    render(<App />);
    expect(screen.getByText('PearlCard Fare System')).toBeInTheDocument();
  });

  test('renders journey form', () => {
    render(<App />);
    expect(screen.getByText('PearlCard Fare Calculator')).toBeInTheDocument();
    expect(screen.getByText('Calculate Fares')).toBeInTheDocument();
  });

  test('calculates fares successfully', async () => {
    const mockResponse = {
      journeys: [{ from_zone: 1, to_zone: 2, fare: 55 }],
      total_fare: 55
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    render(<App />);
    
    const calculateButton = screen.getByText('Calculate Fares');
    await userEvent.click(calculateButton);

    await waitFor(() => {
      expect(screen.getByText('Fare Calculation Results')).toBeInTheDocument();
      expect(screen.getByText('55 cents')).toBeInTheDocument();
    });

    expect(fetch).toHaveBeenCalledWith('http://127.0.0.1:5000/api/calculate-fare', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        journeys: [{ from_zone: 1, to_zone: 1, description: '' }]
      }),
    });
  });

  test('displays error message on failed request', async () => {
    const mockErrorResponse = {
      error: 'No journeys provided'
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => mockErrorResponse,
    });

    render(<App />);
    
    const calculateButton = screen.getByText('Calculate Fares');
    await userEvent.click(calculateButton);

    await waitFor(() => {
      expect(screen.getByText('No journeys provided')).toBeInTheDocument();
    });
  });

  test('displays error message on network error', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    render(<App />);
    
    const calculateButton = screen.getByText('Calculate Fares');
    await userEvent.click(calculateButton);

    await waitFor(() => {
      expect(screen.getByText('Network error')).toBeInTheDocument();
    });
  });

  test('shows loading state during calculation', async () => {
    (fetch as jest.Mock).mockImplementationOnce(() => 
      new Promise(resolve => setTimeout(() => resolve({
        ok: true,
        json: async () => ({ journeys: [], total_fare: 0 })
      }), 100))
    );

    render(<App />);
    
    const calculateButton = screen.getByText('Calculate Fares');
    await userEvent.click(calculateButton);

    expect(screen.getByText('Calculating...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText('Calculating...')).not.toBeInTheDocument();
    });
  });
});
