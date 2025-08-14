import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { SalesPipeline } from './sales-pipeline.js';
import type { OpportunityType } from './opportunity-type.js';
import type { PipelineStageType } from './pipeline-stage-type.js';

const commonCompositionStyle: React.CSSProperties = {
  padding: 'var(--spacing-large)',
  backgroundColor: 'var(--colors-surface-background)',
  minHeight: '100vh', // Ensure content is visible
};

const customStages: PipelineStageType[] = [
  { id: 'new', name: 'New Inquiry', order: 1 },
  { id: 'demo', name: 'Demo Scheduled', order: 2 },
  { id: 'evaluation', name: 'Evaluation', order: 3 },
  { id: 'contract_sent', name: 'Contract Sent', order: 4 },
  { id: 'won', name: 'Won', order: 5 },
];

const customOpportunities: OpportunityType[] = [
  {
    id: 'opp101',
    name: 'Enterprise CRM Setup',
    companyName: 'Innovatech Ltd.',
    description: 'Full CRM suite for 100+ users, including custom integrations.',
    value: 75000,
    stageId: 'demo',
    probability: 60,
    closingDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'userA',
  },
  {
    id: 'opp102',
    name: 'SMB Marketing Automation',
    companyName: 'Growth Co.',
    description: 'Marketing automation tools for small business segment.',
    value: 22000,
    stageId: 'new',
    probability: 30,
    closingDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'userB',
  },
  {
    id: 'opp103',
    name: 'Consulting Services',
    companyName: 'Future Forward Inc.',
    description: 'Strategic consulting for digital transformation project.',
    value: 48000,
    stageId: 'evaluation',
    probability: 75,
    closingDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'userA',
  },
  {
    id: 'opp104',
    name: 'Software License Renewal',
    companyName: 'Reliable Systems',
    description: 'Annual license renewal for existing software.',
    value: 15000,
    stageId: 'won',
    probability: 100,
    closingDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'userC',
  },
  {
    id: 'opp105',
    name: 'Advanced Analytics Package',
    companyName: 'Data Insights LLC',
    description: 'Implementation of advanced business intelligence and analytics.',
    value: 95000,
    stageId: 'contract_sent',
    probability: 90,
    closingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'userB',
  },
];

export const BasicSalesPipeline = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <div style={commonCompositionStyle}>
        <SalesPipeline />
      </div>
    </MyCrmTheme>
  </MemoryRouter>
);

export const CustomSalesPipelineWithClickHandler = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <div style={commonCompositionStyle}>
        <SalesPipeline
          stages={customStages}
          opportunities={customOpportunities}
          onOpportunityClick={(opportunityId) => {
            // eslint-disable-next-line no-console
            console.log(`Opportunity clicked: ${opportunityId}`);
            alert(`Opportunity clicked: ${opportunityId}`);
          }}
        />
      </div>
    </MyCrmTheme>
  </MemoryRouter>
);

export const SalesPipelineWithEmptyStages = () => {
  const stagesWithEmpty: PipelineStageType[] = [
    { id: 'lead_gen', name: 'Lead Generation', order: 1 },
    { id: 'initial_contact', name: 'Initial Contact', order: 2 },
    { id: 'needs_analysis', name: 'Needs Analysis', order: 3 },
    { id: 'closed_deal', name: 'Closed Deal', order: 4 },
  ];

  const opportunitiesForEmptyTest: OpportunityType[] = [
    {
      id: 'emptyOpp1',
      name: 'Website Redesign',
      companyName: 'Pixel Perfect Design',
      description: 'Full website redesign and development.',
      value: 18000,
      stageId: 'initial_contact', // Only one opportunity in one stage
      probability: 50,
      closingDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
      ownerId: 'userX',
    },
  ];

  return (
    <MemoryRouter>
      <MyCrmTheme>
        <div style={commonCompositionStyle}>
          <SalesPipeline
            stages={stagesWithEmpty}
            opportunities={opportunitiesForEmptyTest}
          />
        </div>
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const SalesPipelineWithFewOpportunities = () => {
    const fewOpportunities: OpportunityType[] = customOpportunities.slice(0, 2);
    return (
        <MemoryRouter>
            <MyCrmTheme>
                <div style={commonCompositionStyle}>
                    <SalesPipeline
                        stages={customStages}
                        opportunities={fewOpportunities}
                    />
                </div>
            </MyCrmTheme>
        </MemoryRouter>
    );
};