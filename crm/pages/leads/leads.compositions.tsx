import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { Leads } from './leads.js';
import type { Lead } from '@my-crm/crm.ui.lead-list';

const mockLeadsData: Lead[] = [
  {
    id: 'lead-001',
    name: 'Alice Wonderland',
    email: 'alice.w@example.com',
    company: 'Curiouser & Co.',
    position: 'Chief Imagineer',
    status: 'qualified',
    createdAt: '2023-10-01T10:00:00Z',
    lastContactedAt: '2023-11-15T14:30:00Z',
    dealValue: 75000,
    avatarUrl: 'https://via.placeholder.com/40/FFD700/000000?Text=AW',
    source: 'Referral',
    tags: ['b2b', 'enterprise', 'priority'],
    notes: 'Very interested in the new "Looking Glass" platform feature.',
  },
  {
    id: 'lead-002',
    name: 'Bob The Builder',
    email: 'bob.b@example.com',
    company: 'Fixit Fast Inc.',
    position: 'Construction Lead',
    status: 'contacted',
    createdAt: '2023-09-15T12:00:00Z',
    lastContactedAt: '2023-11-10T09:00:00Z',
    dealValue: 25000,
    avatarUrl: 'https://via.placeholder.com/40/4682B4/FFFFFF?Text=BB',
    source: 'Website Inquiry',
    tags: ['smb', 'construction'],
    phone: '555-0102',
  },
  {
    id: 'lead-003',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    company: 'Peanuts Corp.',
    position: 'Project Manager',
    status: 'new',
    createdAt: '2023-11-20T09:00:00Z',
    avatarUrl: 'https://via.placeholder.com/40/A0522D/FFFFFF?Text=CB',
    source: 'Cold Call',
    tags: ['follow-up', 'cartoon_industry'],
  },
  {
    id: 'lead-004',
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    company: 'Themyscira Exports',
    position: 'Ambassador',
    status: 'proposal',
    createdAt: '2023-08-05T15:00:00Z',
    lastContactedAt: '2023-11-18T11:00:00Z',
    dealValue: 150000,
    avatarUrl: 'https://via.placeholder.com/40/0000FF/FFFFFF?Text=DP',
    source: 'Networking Event',
    tags: ['international', 'high-value'],
  },
];

export const BasicLeadsPage = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Leads
          leads={mockLeadsData}
          title="Current Sales Leads"
          subtitle="Overview of all active sales prospects."
          onLeadClick={(leadId) => {
            // eslint-disable-next-line no-console
            console.log(`Lead clicked: ${leadId}`);
            // In a real app, this might navigate or open a modal
            alert(`Lead card clicked: ${leadId}. Check console for details.`);
          }}
        />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const LeadsPageWithLoading = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Leads
          loading={true}
          title="Fetching Leads..."
          subtitle="Please wait while we load the latest lead information."
        />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const LeadsPageWithError = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Leads
          error="Failed to load leads. The server returned an unexpected error. Please try again later or contact support."
          title="Error Loading Leads"
          subtitle="We encountered a problem while fetching your leads."
        />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const LeadsPageEmpty = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Leads
          leads={[]}
          title="No Leads Found"
          subtitle="There are currently no leads matching your criteria. Try adjusting filters or creating new ones."
        />
      </MyCrmTheme>
    </MemoryRouter>
  );
};