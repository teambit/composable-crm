import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Leads } from './leads.js';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import type { Lead } from '@my-crm/crm.ui.lead-list';

const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Test Lead',
    email: 'test@example.com',
    company: 'Test Co',
    status: 'new',
    createdAt: '2024-01-01',
  },
];

describe('Leads Component', () => {
  it('should render without error', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Leads leads={mockLeads} />
        </MyCrmTheme>
      </MemoryRouter>
    );
    expect(container).toBeInTheDocument();
  });

  it('should display error message when error is provided', () => {
    render(
      <MemoryRouter>
        <MyCrmTheme>
          <Leads error="Test error message" />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const errorElement = screen.getByText('Test error message');
    expect(errorElement).toBeInTheDocument();
  });
});