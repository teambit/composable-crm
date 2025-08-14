import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { Dashboard } from './dashboard.js';
import styles from './dashboard.module.scss';

describe('Dashboard Component', () => {
  it('should render the dashboard title', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Dashboard />
        </MyCrmTheme>
      </MemoryRouter>
    );

    const titleElement = container.querySelector(`.${styles.header} h2`);
    expect(titleElement).toBeInTheDocument();
    expect((titleElement as HTMLElement).textContent).toBe('Dashboard');
  });

  it('should render the metrics section', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Dashboard />
        </MyCrmTheme>
      </MemoryRouter>
    );

    const metricsSection = container.querySelector(`.${styles.metricsSection}`);
    expect(metricsSection).toBeInTheDocument();
  });

  it('should render the chart section', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Dashboard />
        </MyCrmTheme>
      </MemoryRouter>
    );

    const chartSection = container.querySelector(`.${styles.chartSection}`);
    expect(chartSection).toBeInTheDocument();
  });
});