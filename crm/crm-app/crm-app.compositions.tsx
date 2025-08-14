import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { CrmApp } from "./crm-app.js";

/**
 * Composition to display the CRM application, defaulting to the Dashboard view.
 */
export const CrmAppDashboardView = () => {
  return (
    <MemoryRouter initialEntries={['/']}>
      <MyCrmTheme>
        <CrmApp />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

/**
 * Composition to display the CRM application with the Contacts page active.
 */
export const CrmAppContactsView = () => {
  return (
    <MemoryRouter initialEntries={['/contacts']}>
      <MyCrmTheme>
        <CrmApp />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

/**
 * Composition to display the CRM application with the Sales page active.
 */
export const CrmAppSalesView = () => {
  return (
    <MemoryRouter initialEntries={['/sales']}>
      <MyCrmTheme>
        <CrmApp />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

/**
 * Composition to display the CRM application with the Marketing page active.
 */
export const CrmAppMarketingView = () => {
  return (
    <MemoryRouter initialEntries={['/marketing']}>
      <MyCrmTheme>
        <CrmApp />
      </MyCrmTheme>
    </MemoryRouter>
  );
};