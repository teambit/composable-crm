import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { Dashboard } from './dashboard.js';

export const BasicDashboard = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Dashboard />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const DashboardWithCustomStyle = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Dashboard style={{ border: '2px solid var(--colors-primary-default)', padding: 'var(--spacing-large)' }} />
      </MyCrmTheme>
    </MemoryRouter>
  );
};