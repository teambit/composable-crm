import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { Marketing } from './marketing.js';
import type { MarketingCampaignType } from './marketing-campaign-type.js';

export const DefaultMarketingView = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Marketing />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const CampaignsTabActive = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Marketing activeTab="campaigns" />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

const customCampaignsData: MarketingCampaignType[] = [
  {
    id: 'custom-1',
    name: 'End of Year Mega Sale',
    status: 'Active',
    emailsSent: 25000,
    openRate: 40.1,
    clickRate: 22.5,
    conversionRate: 6.8,
    createdAt: '2023-12-01T09:00:00Z',
    sentAt: '2023-12-05T10:00:00Z',
  },
  {
    id: 'custom-2',
    name: 'New Year Welcome Series - Part 1',
    status: 'Scheduled',
    emailsSent: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    createdAt: '2023-12-15T11:00:00Z',
  },
  {
    id: 'custom-3',
    name: 'Abandoned Cart Recovery - High Value',
    status: 'Active',
    emailsSent: 1500, // Assuming this is ongoing and sends are cumulative
    openRate: 65.2,
    clickRate: 35.7,
    conversionRate: 15.3,
    createdAt: '2023-11-20T14:30:00Z',
    // sentAt might not be applicable for an ongoing automation or could be last trigger
  },
];

export const MarketingWithCustomCampaignData = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Marketing campaigns={customCampaignsData} activeTab="campaigns" />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const MarketingPageWithNoCampaigns = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Marketing campaigns={[]} activeTab="campaigns" />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const AnalyticsTabActive = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Marketing activeTab="analytics" />
      </MyCrmTheme>
    </MemoryRouter>
  );
};