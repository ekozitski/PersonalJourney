import React from 'react';
import { FareCalculationResult } from '../types';

interface FareTableProps {
  result: FareCalculationResult | null;
}

const FareTable: React.FC<FareTableProps> = ({ result }) => {
  if (!result) return null;

  return (
    <div className="fare-table">
      <h3>Fare Calculation Results</h3>
      <table>
        <thead>
          <tr>
            <th>Journey #</th>
            <th>From Zone</th>
            <th>To Zone</th>
            <th>Description</th>
            <th>Fare (cents)</th>
          </tr>
        </thead>
        <tbody>
          {result.journeys.map((journey, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{journey.from_zone}</td>
              <td>{journey.to_zone}</td>
              <td>{journey.description || '-'}</td>
              <td>{journey.fare}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="total-row">
            <td colSpan={4}><strong>Total Daily Fare:</strong></td>
            <td><strong>{result.total_fare} cents</strong></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default FareTable;