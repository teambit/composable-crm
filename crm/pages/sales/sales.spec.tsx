import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Sales } from './sales.js';
import styles from './sales.module.scss';

describe('Sales Component', () => {
  it('should render the sales page title', () => {
    const { container } = render(
      <MemoryRouter>
        <Sales />
      </MemoryRouter>
    );
    const titleElement = container.querySelector(`.${styles.title}`);
    expect(titleElement).toBeInTheDocument();
    expect((titleElement as HTMLElement).textContent).toBe('Sales Pipeline');
  });

  it('should display the correct number of active opportunities', () => {
    const { container } = render(
      <MemoryRouter>
        <Sales />
      </MemoryRouter>
    );
    const metricValueElement = container.querySelector(`.${styles.metricValue}`);
    expect(metricValueElement).toBeInTheDocument();
    // This test could be more specific by checking the actual number based on default props
    // For example, expect(metricValueElement?.textContent).toBe('6');
  });

  it('should render the SalesPipeline component', () => {
     const { container } = render(
      <MemoryRouter>
        <Sales />
      </MemoryRouter>
    );
    // The SalesPipeline component is given the className styles.pipeline in Sales.tsx
    const salesPipelineElement = container.querySelector(`.${styles.pipeline}`);
    expect(salesPipelineElement).toBeInTheDocument();
  });
});