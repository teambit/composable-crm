import React from 'react';
import { PageLayout } from '@my-crm/design.layouts.page-layout';
import { LeadList } from '@my-crm/crm.ui.lead-list';
import type { PageLayoutType } from '@my-crm/design.layouts.page-layout';
import type { Lead } from '@my-crm/crm.ui.lead-list';
import styles from './leads.module.scss';

export type LeadsProps = {
  /**
   * Optional array of leads to display
   */
  leads?: Lead[];
  
  /**
   * Optional title for the leads page
   */
  title?: string;
  
  /**
   * Optional subtitle for the leads page
   */
  subtitle?: string;
  
  /**
   * Optional handler for when a lead is clicked
   */
  onLeadClick?: (leadId: string) => void;
  
  /**
   * Optional loading state indicator
   */
  loading?: boolean;
  
  /**
   * Optional error message
   */
  error?: string;
  
  /**
   * Optional CSS class for additional styling
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
}

/**
 * Leads page component for tracking and managing leads in the CRM application.
 * Displays a list of leads with their status and assignment information using the LeadList component.
 */
export function Leads({
  leads,
  title = 'Sales Leads',
  subtitle = 'Track and manage your potential customers',
  onLeadClick,
  loading,
  error,
  className,
  style
}: LeadsProps) {
  const pageLayout: PageLayoutType = {
    title: title,
    description: 'Manage and track your sales leads in one place',
    keywords: 'leads, sales, crm, customer relationship management, prospects',
    breadcrumbs: [
      { label: 'Dashboard', path: '/' },
      { label: 'Leads' }
    ]
  };

  return (
    <div className={styles.leadsPageWrapper} style={style}>
      <PageLayout
        page={pageLayout}
        className={className}
        contentClassName={styles.leadsPageContent}
      >
        <div className={styles.leadsContainer}>
          <LeadList
            leads={leads}
            title={title}
            subtitle={subtitle}
            onLeadClick={onLeadClick}
            loading={loading}
            error={error}
            className={styles.leadsList}
          />
        </div>
      </PageLayout>
    </div>
  );
}