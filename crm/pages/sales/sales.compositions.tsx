import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { Sales } from './sales.js';
import type { OpportunityType } from './opportunity-type.js';
import type { PipelineStageType } from './pipeline-stage-type.js';

const customStages: PipelineStageType[] = [
  { id: 'lead', name: 'New Lead', order: 1 },
  { id: 'contacted', name: 'Initial Contact', order: 2 },
  { id: 'demo_scheduled', name: 'Demo Scheduled', order: 3 },
  { id: 'proposal_sent', name: 'Proposal Sent', order: 4 },
  { id: 'negotiating_deal', name: 'Negotiating', order: 5 },
  { id: 'closed_won_custom', name: 'Deal Won', order: 6 },
  { id: 'closed_lost_custom', name: 'Deal Lost', order: 7 },
];

const customOpportunities: OpportunityType[] = [
  {
    id: 'customOpp1',
    name: 'Startup Success Package',
    companyName: 'InnovateNow Solutions',
    description: 'Comprehensive CRM and sales toolkit for growing startups.',
    value: 25000,
    stageId: 'demo_scheduled',
    probability: 60,
    closingDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(), // Approx 20 days from now
    ownerId: 'userX',
  },
  {
    id: 'customOpp2',
    name: 'Enterprise Marketing Automation',
    companyName: 'MarketLeads Inc.',
    description: 'Full-scale marketing automation platform integration.',
    value: 75000,
    stageId: 'proposal_sent',
    probability: 75,
    closingDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // Approx 10 days from now
    ownerId: 'userY',
  },
  {
    id: 'customOpp3',
    name: 'Consulting Services Retainer',
    companyName: 'Strategy First Partners',
    description: 'Monthly retainer for strategic sales consulting.',
    value: 15000,
    stageId: 'negotiating_deal',
    probability: 85,
    closingDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // Approx 5 days from now
    ownerId: 'userX',
  },
  {
    id: 'customOpp4',
    name: 'Small Business CRM Upgrade',
    companyName: 'Local Biz Boosters',
    description: 'Upgrade from basic to professional CRM tier.',
    value: 8000,
    stageId: 'contacted',
    probability: 30,
    closingDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString(), // Approx 35 days from now
    ownerId: 'userZ',
  },
  {
    id: 'customOpp5',
    name: 'Software License Renewal Q4',
    companyName: 'Reliable Tech Systems',
    description: 'Annual renewal for core software licenses.',
    value: 40000,
    stageId: 'closed_won_custom',
    probability: 100,
    closingDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    ownerId: 'userY',
  },
];

export const BasicSalesPage = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <Sales />
    </MyCrmTheme>
  </MemoryRouter>
);

export const SalesPageWithCustomData = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <Sales
        stages={customStages}
        opportunities={customOpportunities}
        onOpportunityClick={(opportunityId) => {
          // eslint-disable-next-line no-console
          console.log(`Sales Page: Opportunity clicked: ${opportunityId}`);
          alert(`Sales Page: Opportunity clicked: ${opportunityId}`);
        }}
      />
    </MyCrmTheme>
  </MemoryRouter>
);

export const SalesPageWithEmptyPipeline = () => {
  const stagesForEmptyPipeline: PipelineStageType[] = [
    { id: 'empty_new', name: 'New', order: 1 },
    { id: 'empty_qualify', name: 'Qualifying', order: 2 },
    { id: 'empty_present', name: 'Presenting Offer', order: 3 },
    { id: 'empty_close', name: 'Closing', order: 4 },
  ];

  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Sales
          stages={stagesForEmptyPipeline}
          opportunities={[]}
          onOpportunityClick={(opportunityId) => {
            // eslint-disable-next-line no-console
            console.log(`Sales Page (Empty): Opportunity clicked: ${opportunityId}`);
          }}
        />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const SalesPageWithFewOpportunities = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <Sales
        stages={customStages.slice(0, 4)} // Use fewer stages for variety
        opportunities={customOpportunities.slice(0, 2)} // Use only first two opportunities
      />
    </MyCrmTheme>
  </MemoryRouter>
);