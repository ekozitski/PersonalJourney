import React from 'react';
import { render, screen } from '@testing-library/react';
import FareTable from './FareTable';
import { FareCalculationResult } from '../types';

describe('FareTable', () => {
  test('renders nothing when result is null', () => {
    const { container } = render(<FareTable result={null} />);
    expect(container.firstChild).toBeNull();
  });

  test('renders table with single journey result', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 1,
          to_zone: 2,
          fare: 55,
          description: 'Home to Work'
        }
      ],
      total_fare: 55
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('Fare Calculation Results')).toBeInTheDocument();
    expect(screen.getAllByText('1')).toHaveLength(2); // Journey number and from zone
    expect(screen.getByText('2')).toBeInTheDocument(); // To zone
    expect(screen.getByText('Home to Work')).toBeInTheDocument();
    expect(screen.getByText('55')).toBeInTheDocument(); // Fare
    expect(screen.getByText('55 cents')).toBeInTheDocument(); // Total fare
  });

  test('renders table with multiple journey results', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 1,
          to_zone: 2,
          fare: 55,
          description: 'Home to Work'
        },
        {
          from_zone: 2,
          to_zone: 3,
          fare: 45,
          description: 'Work to Gym'
        },
        {
          from_zone: 3,
          to_zone: 1,
          fare: 65
        }
      ],
      total_fare: 165
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('Fare Calculation Results')).toBeInTheDocument();
    
    // Check that we have the correct number of each zone number
    expect(screen.getAllByText('1')).toHaveLength(3); // Journey 1 number, Journey 1 from zone, Journey 3 to zone
    expect(screen.getAllByText('2')).toHaveLength(3); // Journey 2 number, Journey 1 to zone, Journey 2 from zone
    expect(screen.getAllByText('3')).toHaveLength(3); // Journey 3 number, Journey 2 to zone, Journey 3 from zone
    
    // Check descriptions
    expect(screen.getByText('Home to Work')).toBeInTheDocument();
    expect(screen.getByText('Work to Gym')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument(); // Empty description shows as dash
    
    // Check fares
    expect(screen.getByText('55')).toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();
    expect(screen.getByText('65')).toBeInTheDocument();
    
    // Check total fare
    expect(screen.getByText('165 cents')).toBeInTheDocument();
  });

  test('renders dash for empty description', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 1,
          to_zone: 1,
          fare: 40
        }
      ],
      total_fare: 40
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('-')).toBeInTheDocument();
  });

  test('renders table headers correctly', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 1,
          to_zone: 1,
          fare: 40
        }
      ],
      total_fare: 40
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('Journey #')).toBeInTheDocument();
    expect(screen.getByText('From Zone')).toBeInTheDocument();
    expect(screen.getByText('To Zone')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByText('Fare (cents)')).toBeInTheDocument();
  });

  test('renders total row with correct styling class', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 1,
          to_zone: 1,
          fare: 40
        }
      ],
      total_fare: 40
    };

    const { container } = render(<FareTable result={result} />);

    const totalRow = container.querySelector('.total-row');
    expect(totalRow).toBeInTheDocument();
    expect(totalRow).toHaveTextContent('Total Daily Fare:');
    expect(totalRow).toHaveTextContent('40 cents');
  });

  test('renders with zero fare', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 4,
          to_zone: 5,
          fare: 0,
          description: 'Invalid zones'
        }
      ],
      total_fare: 0
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('0')).toBeInTheDocument(); // Fare
    expect(screen.getByText('0 cents')).toBeInTheDocument(); // Total fare
  });

  test('renders empty description as undefined', () => {
    const result: FareCalculationResult = {
      journeys: [
        {
          from_zone: 1,
          to_zone: 1,
          fare: 40,
          description: ''
        }
      ],
      total_fare: 40
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('-')).toBeInTheDocument();
  });

  test('handles large numbers of journeys', () => {
    const journeys = Array.from({ length: 20 }, (_, index) => ({
      from_zone: 1,
      to_zone: 1,
      fare: 40,
      description: `Journey ${index + 1}`
    }));

    const result: FareCalculationResult = {
      journeys,
      total_fare: 800
    };

    render(<FareTable result={result} />);

    expect(screen.getByText('800 cents')).toBeInTheDocument();
    expect(screen.getByText('Journey 1')).toBeInTheDocument();
    expect(screen.getByText('Journey 20')).toBeInTheDocument();
  });
});