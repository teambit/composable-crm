import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { LeadList } from './lead-list.js';
import type { Lead } from './lead-type.js';

// Mock data for a populated list example
const populatedLeadsData: Lead[] = [
  {
    id: 'pop-001',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@company.co',
    company: 'Synergy Dynamics',
    position: 'Sales Director',
    status: 'qualified',
    createdAt: '2023-10-15T09:30:00Z',
    lastContactedAt: '2023-11-20T14:00:00Z',
    dealValue: 95000,
    avatarUrl: 'https://via.placeholder.com/40/FFC107/000000?Text=EV',
    source: 'Networking Event',
    tags: ['b2b', 'high-potential', 'follow-up-soon'],
    notes: 'Met at the annual tech summit. Very interested in our new platform.',
  },
  {
    id: 'pop-002',
    name: 'Marcus Chen',
    email: 'm.chen@corpmail.io',
    company: 'Innovate Hub',
    position: 'Product Manager',
    status: 'proposal',
    createdAt: '2023-09-01T11:15:00Z',
    lastContactedAt: '2023-11-18T10:00:00Z',
    dealValue: 60000,
    source: 'LinkedIn Outreach',
    tags: ['saas', 'mid-market'],
    phone: '(555) 234-5678',
  },
  {
    id: 'pop-003',
    name: 'Sophia Lorenzi',
    email: 'sophia.l@webmail.com',
    company: 'Creative Solutions Agency',
    status: 'new',
    createdAt: '2023-11-25T16:45:00Z',
    source: 'Website Sign-up',
    tags: ['smb', 'design-services'],
    position: 'Founder',
  },
  {
    id: 'pop-004',
    name: 'David Kim',
    email: 'dkim@techforward.dev',
    company: 'TechForward Dev',
    position: 'Lead Developer',
    status: 'contacted',
    createdAt: '2023-10-05T08:20:00Z',
    lastContactedAt: '2023-11-10T12:00:00Z',
    dealValue: 30000,
    tags: ['software', 'consulting'],
  },
  {
    id: 'pop-005',
    name: 'Isabelle Moreau',
    email: 'isabelle.m@globaltrade.com',
    company: 'Global Trade Co.',
    position: 'International Ops Manager',
    status: 'closed-won',
    createdAt: '2023-07-12T10:00:00Z',
    lastContactedAt: '2023-10-28T16:30:00Z',
    dealValue: 120000,
    source: 'Partner Referral',
    tags: ['enterprise', 'logistics'],
    notes: 'Successful implementation. Happy client.',
  },
];

export const DefaultLeadList = () => (
  <MemoryRouter>
    <MyCrmTheme>
      {/* This will use the default title, subtitle, and leads provided within the LeadList component */}
      <LeadList />
    </MyCrmTheme>
  </MemoryRouter>
);

export const PopulatedLeadListWithHandler = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <LeadList
        title="Key Account Leads"
        subtitle="Priority leads requiring immediate attention. Click a card to see details."
        leads={populatedLeadsData}
        onLeadClick={(leadId) => {
          // In a real app, this might navigate to a lead detail page or open a modal
          console.log(`Lead card clicked: ${leadId}`);
          alert(`Lead card clicked: ${leadId}. Check console for more info.`);
        }}
      />
    </MyCrmTheme>
  </MemoryRouter>
);

export const LeadListLoadingState = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <LeadList 
        title="Fetching Latest Leads" 
        subtitle="Please stand by while we retrieve the most current lead information." 
        loading 
      />
    </MyCrmTheme>
  </MemoryRouter>
);

export const LeadListEmptyAndErrorStates = () => (
  <MemoryRouter>
    <MyCrmTheme>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 'var(--spacing-xl)', 
        padding: 'var(--spacing-large)', 
        backgroundColor: 'var(--colors-surface-background)' 
      }}>
        <div>
          <h3 style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-emphasis)', marginBottom: 'var(--spacing-small)' }}>Empty State Example:</h3>
          <LeadList
            title="No New Leads Today"
            subtitle="Check back later or try adjusting your filters."
            leads={[]}
          />
        </div>
        
        <hr style={{ 
          border: 'none', 
          borderTop: '1px solid var(--colors-divider)', 
          margin: 'var(--spacing-medium) 0'
        }} />
        
        <div>
          <h3 style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-emphasis)', marginBottom: 'var(--spacing-small)' }}>Error State Example:</h3>
          <LeadList
            title="Problem Retrieving Leads"
            subtitle="We encountered an issue while trying to fetch the lead data."
            error="Failed to connect to the lead service. Please check your internet connection or contact support if the problem persists."
          />
        </div>
      </div>
    </MyCrmTheme>
  </MemoryRouter>
);