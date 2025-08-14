import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LeadList } from './lead-list.js';
import type { Lead } from './lead-type.js';
import styles from './lead-list.module.scss';

const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Test Lead',
    email: 'test@example.com',
    company: 'Test Company',
    position: 'Test Position',
    status: 'qualified',
    createdAt: '2024-01-01T00:00:00.000Z',
    lastContactedAt: '2024-01-02T00:00:00.000Z',
    dealValue: 1000,
    source: 'Test Source',
    tags: ['test'],
  },
];

describe('LeadList', () => {
  it('renders the title and subtitle', () => {
    const { container } = render(
      <MemoryRouter>
        <LeadList title="Test Title" subtitle="Test Subtitle" leads={mockLeads} />
      </MemoryRouter>
    );

    const titleElement = container.querySelector(`.${styles.header}`);
    const subtitleElement = container.querySelector(`.${styles.subheader}`);

    expect(titleElement).toHaveTextContent('Test Title');
    expect(subtitleElement).toHaveTextContent('Test Subtitle');
  });

  it('renders a lead card for each lead', () => {
    const { container } = render(
      <MemoryRouter>
        <LeadList leads={mockLeads} />
      </MemoryRouter>
    );

    const leadCards = container.querySelectorAll(`.${styles.leadCard}`);
    expect(leadCards.length).toBe(mockLeads.length);
  });
});
