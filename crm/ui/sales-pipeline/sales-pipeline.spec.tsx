import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SalesPipeline } from './sales-pipeline.js';
import styles from './sales-pipeline.module.scss';
import { OpportunityType } from './opportunity-type.js';
import { PipelineStageType } from './pipeline-stage-type.js';

const mockStages: PipelineStageType[] = [
  { id: 'lead', name: 'Lead', order: 1 },
  { id: 'qualification', name: 'Qualification', order: 2 },
];

const mockOpportunities: OpportunityType[] = [
  {
    id: '1',
    name: 'Test Opportunity',
    companyName: 'Test Co',
    description: 'Test Description',
    value: 1000,
    stageId: 'lead',
    probability: 50,
    closingDate: new Date().toISOString(),
    ownerId: 'user1',
  },
];

describe('SalesPipeline Component', () => {
  it('renders without crashing', () => {
    render(
      <MemoryRouter>
        <SalesPipeline stages={mockStages} opportunities={mockOpportunities} />
      </MemoryRouter>
    );
  });

  it('displays the correct number of stages', () => {
    const { container } = render(
      <MemoryRouter>
        <SalesPipeline stages={mockStages} opportunities={mockOpportunities} />
      </MemoryRouter>
    );
    const stageElements = container.querySelectorAll(`.${styles.stage}`);
    expect(stageElements.length).toBe(mockStages.length);
  });

  it('displays opportunities in the correct stage', () => {
    const { container } = render(
      <MemoryRouter>
        <SalesPipeline stages={mockStages} opportunities={mockOpportunities} />
      </MemoryRouter>
    );
    const opportunityTitle = container.querySelector(`.${styles.opportunityTitle}`);
    expect(opportunityTitle?.textContent).toBe(mockOpportunities[0].name);
  });
});