import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { AppLayout } from './app-layout.js';
import type { PageLayoutType } from '@my-crm/design.layouts.page-layout';

const commonContentStyles: React.CSSProperties = {
  padding: 'var(--spacing-large)',
  border: '1px solid var(--colors-divider)',
  borderRadius: 'var(--borders-radius-medium)',
  backgroundColor: 'var(--colors-surface-secondary)',
  color: 'var(--colors-text-primary)',
  minHeight: '300px',
};

const headingStyles: React.CSSProperties = {
  fontSize: 'var(--typography-sizes-heading-h3)',
  color: 'var(--colors-text-emphasis)',
  marginBottom: 'var(--spacing-medium)',
};

const paragraphStyles: React.CSSProperties = {
  fontSize: 'var(--typography-sizes-body-medium)',
  lineHeight: 'var(--typography-line-height-base)',
  marginBottom: 'var(--spacing-small)',
};

const iconStyle: React.CSSProperties = {
  fontSize: 'var(--typography-sizes-body-large)',
  marginRight: 'var(--spacing-xs)',
};

export const BasicAppLayoutWithDashboard = () => {
  const pageDetails: PageLayoutType = {
    title: 'CRM Dashboard',
    description: 'Overview of your CRM activities and metrics.',
    breadcrumbs: [{ label: 'Dashboard' }],
  };

  return (
    <MemoryRouter initialEntries={['/dashboard']}>
      <MyCrmTheme>
        <AppLayout page={pageDetails}>
          <div style={commonContentStyles}>
            <h2 style={headingStyles}>Dashboard Overview</h2>
            <p style={paragraphStyles}>
              Welcome to your CRM dashboard. Here you can see a summary of your sales,
              customer interactions, and upcoming tasks.
            </p>
            <p style={paragraphStyles}>
              Navigate using the sidebar to access different modules of the CRM.
            </p>
            <button
              style={{
                padding: 'var(--spacing-small) var(--spacing-default)',
                backgroundColor: 'var(--colors-primary-default)',
                color: 'var(--colors-text-inverse)', // Removed !important
                border: 'none',
                borderRadius: 'var(--borders-radius-small)',
                cursor: 'var(--interactions-cursor-pointer)',
                marginTop: 'var(--spacing-medium)',
                fontSize: 'var(--typography-sizes-body-default)',
              }}
            >
              View Detailed Reports
            </button>
          </div>
        </AppLayout>
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const AppLayoutForCustomerManagement = () => {
  const pageDetails: PageLayoutType = {
    title: 'Customer List - CRM',
    description: 'Manage and view all customers in the CRM system.',
    keywords: 'crm, customers, contacts, accounts, management',
    canonicalUrl: 'https://example.com/crm/customers',
    breadcrumbs: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Customers' },
    ],
  };

  return (
    <MemoryRouter initialEntries={['/customers']}>
      <MyCrmTheme>
        <AppLayout page={pageDetails}>
          <div style={commonContentStyles}>
            <h2 style={headingStyles}>Customer Management</h2>
            <p style={paragraphStyles}>
              This section allows you to view, add, edit, and delete customer records.
              Use the search and filter options to find specific customers.
            </p>
            <ul style={{ listStyle: 'disc', paddingLeft: 'var(--spacing-medium)' }}>
              <li style={paragraphStyles}>Jane Doe - jane.doe@example.com</li>
              <li style={paragraphStyles}>John Smith - john.smith@example.com</li>
              <li style={paragraphStyles}>Alice Brown - alice.brown@example.com</li>
            </ul>
             <button
              style={{
                padding: 'var(--spacing-small) var(--spacing-default)',
                backgroundColor: 'var(--colors-actions-create)',
                color: 'var(--colors-text-inverse)', // Removed !important
                border: 'none',
                borderRadius: 'var(--borders-radius-small)',
                cursor: 'var(--interactions-cursor-pointer)',
                marginTop: 'var(--spacing-medium)',
                fontSize: 'var(--typography-sizes-body-default)',
              }}
            >
              Add New Customer
            </button>
          </div>
        </AppLayout>
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const AppLayoutForSettingsPageWithTabs = () => {
  const pageDetails: PageLayoutType = {
    title: 'CRM Settings',
    description: 'Configure application settings, user roles, and integrations.',
    breadcrumbs: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Settings' },
    ],
    sections: [
      {
        id: 'profile',
        label: 'Profile',
        icon: <span style={iconStyle} role="img" aria-label="profile">👤</span>,
        content: (
          <div style={{...commonContentStyles, backgroundColor: 'var(--colors-surface-primary)'}}>
            <h3 style={{...headingStyles, fontSize: 'var(--typography-sizes-heading-h4)'}}>User Profile Settings</h3>
            <p style={paragraphStyles}>Update your personal information, password, and notification preferences.</p>
            <p style={paragraphStyles}>Email: john.doe@example.com</p>
          </div>
        ),
      },
      {
        id: 'application',
        label: 'Application',
        icon: <span style={iconStyle} role="img" aria-label="application settings">🛠️</span>,
        content: (
          <div style={{...commonContentStyles, backgroundColor: 'var(--colors-surface-primary)'}}>
            <h3 style={{...headingStyles, fontSize: 'var(--typography-sizes-heading-h4)'}}>Application Preferences</h3>
            <p style={paragraphStyles}>Configure default language, theme (Light/Dark), and regional settings.</p>
            <p style={paragraphStyles}>Current Theme: Light</p>
          </div>
        ),
      },
      {
        id: 'integrations',
        label: 'Integrations',
        icon: <span style={iconStyle} role="img" aria-label="integrations">🔌</span>,
        content: (
          <div style={{...commonContentStyles, backgroundColor: 'var(--colors-surface-primary)'}}>
            <h3 style={{...headingStyles, fontSize: 'var(--typography-sizes-heading-h4)'}}>Manage Integrations</h3>
            <p style={paragraphStyles}>Connect your CRM with other tools like email marketing, calendar, and helpdesk software.</p>
            <p style={paragraphStyles}>Connected: Google Calendar, Mailchimp</p>
          </div>
        ),
      },
    ],
  };

  return (
    <MemoryRouter initialEntries={['/settings']}>
      <MyCrmTheme>
        <AppLayout page={pageDetails}>
          <span>Foo</span>
          {/* Content is handled by the sections prop in PageLayout, AppLayout still needs children */}
        </AppLayout>
      </MyCrmTheme>
    </MemoryRouter>
  );
};