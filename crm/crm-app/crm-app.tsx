import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppLayout } from '@my-crm/crm.layout.app-layout';
import { Dashboard } from '@my-crm/crm.pages.dashboard';
import { Contacts } from '@my-crm/crm.pages.contacts';
import { Leads } from '@my-crm/crm.pages.leads';
import { Sales } from '@my-crm/crm.pages.sales';
import { Marketing } from '@my-crm/crm.pages.marketing';
import { Support } from '@my-crm/crm.pages.support';
import { Spinner } from '@my-crm/design.loaders.spinner';
import styles from './crm-app.module.scss';

/**
 * Main CRM application component that provides routing and layout for the CRM platform
 */
export function CrmApp() {
  const location = useLocation();
  
  // Define page metadata based on current route
  const getCurrentPageDetails = () => {
    const path = location.pathname;
    
    // Default page details
    const defaultDetails = {
      title: 'CRM Platform',
      description: 'Manage your customer relationships efficiently',
      breadcrumbs: [{ label: 'Dashboard', path: '/' }]
    };
    
    // Define page details for different routes
    const pageDetailsMap = {
      '/': {
        title: 'Dashboard',
        description: 'Overview of your CRM performance metrics',
        breadcrumbs: [{ label: 'Dashboard' }]
      },
      '/contacts': {
        title: 'Contact Management',
        description: 'Manage and organize your customer contacts',
        breadcrumbs: [
          { label: 'Dashboard', path: '/' },
          { label: 'Contacts' }
        ]
      },
      '/leads': {
        title: 'Lead Management',
        description: 'Track and convert potential customers',
        breadcrumbs: [
          { label: 'Dashboard', path: '/' },
          { label: 'Leads' }
        ]
      },
      '/sales': {
        title: 'Sales Pipeline',
        description: 'Visualize and manage your sales process',
        breadcrumbs: [
          { label: 'Dashboard', path: '/' },
          { label: 'Sales' }
        ]
      },
      '/marketing': {
        title: 'Marketing Campaigns',
        description: 'Create and manage marketing initiatives',
        breadcrumbs: [
          { label: 'Dashboard', path: '/' },
          { label: 'Marketing' }
        ]
      },
      '/support': {
        title: 'Customer Support',
        description: 'Track and resolve customer inquiries',
        breadcrumbs: [
          { label: 'Dashboard', path: '/' },
          { label: 'Support' }
        ]
      }
    };
    
    // Return the appropriate page details or default
    return pageDetailsMap[path as keyof typeof pageDetailsMap] || defaultDetails;
  };
  
  const pageDetails = getCurrentPageDetails();
  
  return (
    <AppLayout
      page={pageDetails}
      className={styles.crmApp} // Apply styles.crmApp to AppLayout's root
    >
      <React.Suspense 
        fallback={
          <div className={styles.loadingContainer}>
            <Spinner size="large" text="Loading..." />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/support" element={<Support />} />
          {/* Redirect any unknown routes to the dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </React.Suspense>
    </AppLayout>
  );
}