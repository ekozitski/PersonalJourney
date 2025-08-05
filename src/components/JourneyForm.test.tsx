import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import JourneyForm from './JourneyForm';

describe('JourneyForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  test('renders initial form with one journey', () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    expect(screen.getByText('PearlCard Fare Calculator')).toBeInTheDocument();
    expect(screen.getAllByText('From Zone:')).toHaveLength(1);
    expect(screen.getAllByText('To Zone:')).toHaveLength(1);
    expect(screen.getByText('Calculate Fares')).toBeInTheDocument();
  });

  test('adds a new journey when Add Journey button is clicked', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    const addButton = screen.getByText('Add Journey');
    await userEvent.click(addButton);
    
    expect(screen.getAllByText('From Zone:')).toHaveLength(2);
    expect(screen.getAllByText('To Zone:')).toHaveLength(2);
  });

  test('removes a journey when Remove button is clicked', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    // Add a journey first
    const addButton = screen.getByText('Add Journey');
    await userEvent.click(addButton);
    
    expect(screen.getAllByText('From Zone:')).toHaveLength(2);
    
    // Remove the second journey
    const removeButtons = screen.getAllByText('Remove');
    await userEvent.click(removeButtons[0]);
    
    expect(screen.getAllByText('From Zone:')).toHaveLength(1);
  });

  test('does not show Remove button when there is only one journey', () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    expect(screen.queryByText('Remove')).not.toBeInTheDocument();
  });

  test('updates journey zones when dropdowns are changed', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    const fromZoneSelect = screen.getAllByRole('combobox')[0]; // First select is the from zone
    await userEvent.selectOptions(fromZoneSelect, '2');
    
    expect(fromZoneSelect).toHaveValue('2');
  });

  test('updates journey description when input is changed', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    const descriptionInput = screen.getByPlaceholderText('e.g., Home to Work');
    await userEvent.type(descriptionInput, 'Home to Office');
    
    expect(descriptionInput).toHaveValue('Home to Office');
  });

  test('submits form with correct journey data', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    // Update the journey
    const selects = screen.getAllByRole('combobox');
    const fromZoneSelect = selects[0];
    const toZoneSelect = selects[1];
    const descriptionInput = screen.getByPlaceholderText('e.g., Home to Work');
    
    await userEvent.selectOptions(fromZoneSelect, '2');
    await userEvent.selectOptions(toZoneSelect, '3');
    await userEvent.type(descriptionInput, 'Test Journey');
    
    // Submit the form
    const submitButton = screen.getByText('Calculate Fares');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalledWith([
      {
        from_zone: 2,
        to_zone: 3,
        description: 'Test Journey'
      }
    ]);
  });

  test('does not show Add Journey button when 20 journeys are present', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    // Add 19 more journeys (starting with 1)
    const addButton = screen.getByText('Add Journey');
    for (let i = 0; i < 19; i++) {
      await userEvent.click(addButton);
    }
    
    expect(screen.queryByText('Add Journey')).not.toBeInTheDocument();
    expect(screen.getAllByText('From Zone:')).toHaveLength(20);
  });

  test('shows loading state when loading prop is true', () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={true} />);
    
    expect(screen.getByText('Calculating...')).toBeInTheDocument();
    expect(screen.getByText('Calculating...')).toBeDisabled();
  });

  test('disables submit button when loading', () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={true} />);
    
    const submitButton = screen.getByText('Calculating...');
    expect(submitButton).toBeDisabled();
  });

  test('enables submit button when not loading', () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    const submitButton = screen.getByText('Calculate Fares');
    expect(submitButton).not.toBeDisabled();
  });

  test('submits empty description as empty string', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    const submitButton = screen.getByText('Calculate Fares');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalledWith([
      {
        from_zone: 1,
        to_zone: 1,
        description: ''
      }
    ]);
  });

  test('handles multiple journeys with different configurations', async () => {
    render(<JourneyForm onSubmit={mockOnSubmit} loading={false} />);
    
    // Add a second journey
    const addButton = screen.getByText('Add Journey');
    await userEvent.click(addButton);
    
    // Configure first journey
    const selects = screen.getAllByRole('combobox');
    const descriptionInputs = screen.getAllByPlaceholderText('e.g., Home to Work');
    
    await userEvent.selectOptions(selects[0], '1'); // First journey from zone
    await userEvent.selectOptions(selects[1], '2'); // First journey to zone
    await userEvent.type(descriptionInputs[0], 'First Journey');
    
    // Configure second journey
    await userEvent.selectOptions(selects[2], '3'); // Second journey from zone
    await userEvent.selectOptions(selects[3], '1'); // Second journey to zone
    await userEvent.type(descriptionInputs[1], 'Second Journey');
    
    // Submit the form
    const submitButton = screen.getByText('Calculate Fares');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalledWith([
      {
        from_zone: 1,
        to_zone: 2,
        description: 'First Journey'
      },
      {
        from_zone: 3,
        to_zone: 1,
        description: 'Second Journey'
      }
    ]);
  });
});