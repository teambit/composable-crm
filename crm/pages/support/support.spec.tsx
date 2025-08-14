import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Support } from './support.js';
import styles from './support.module.scss';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';

describe('Support Component', () => {
  it('renders the support management heading', () => {
    render(
      <MemoryRouter>
        <MyCrmTheme>
          <Support />
        </MyCrmTheme>
      </MemoryRouter>
    );
    // Target the H2 heading specifically to avoid ambiguity with PageLayout's H1
    const headingElement = screen.getByRole('heading', { name: 'Support Management', level: 2 });
    expect(headingElement).toBeInTheDocument();
  });

  it('renders the total tickets stat', () => {
    render(
      <MemoryRouter>
        <MyCrmTheme>
          <Support />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const totalTicketsElement = screen.getByText('Total Tickets');
    expect(totalTicketsElement).toBeInTheDocument();
  });

  it('applies custom class name to the support page', () => {
    const customClassName = 'custom-support-class';
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Support className={customClassName} />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const supportPageElement = container.querySelector(`.${styles.supportPage}`);
    expect(supportPageElement).toHaveClass(customClassName);
  });
});