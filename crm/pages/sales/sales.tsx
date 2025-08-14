import React from 'react';
import { PageLayout } from '@my-crm/design.layouts.page-layout';
import { SalesPipeline } from '@my-crm/crm.ui.sales-pipeline';
import type { OpportunityType } from './opportunity-type.js';
import type { PipelineStageType } from './pipeline-stage-type.js';
import classNames from 'classnames';
import styles from './sales.module.scss';

export type SalesProps = {
  /**
   * Array of pipeline stages to display
   */
  stages?: PipelineStageType[];
  /**
   * Array of opportunities to display in the pipeline
   */
  opportunities?: OpportunityType[];
  /**
   * Function called when an opportunity card is clicked
   */
  onOpportunityClick?: (opportunityId: string) => void;
  /**
   * Optional CSS class to apply to the component
   */
  className?: string;
  /**
   * Optional CSS styles to apply to the component
   */
  style?: React.CSSProperties;
};

export function Sales({
  stages = DEFAULT_STAGES,
  opportunities = DEFAULT_OPPORTUNITIES,
  onOpportunityClick,
  className,
  style
}: SalesProps) {
  const pageDetails = {
    title: 'Sales Pipeline',
    description: 'Manage your sales opportunities and track deal progress',
    breadcrumbs: [
      { label: 'Dashboard', path: '/' },
      { label: 'Sales' }
    ]
  };

  const handleOpportunityClick = (opportunityId: string) => {
    if (onOpportunityClick) {
      onOpportunityClick(opportunityId);
    }
  };

  return (
    <PageLayout page={pageDetails} className={classNames(styles.salesPage, className)} style={style}>
      <div className={styles.header}>
        <h1 className={styles.title}>Sales Pipeline</h1>
        <p className={styles.description}>
          Track your sales opportunities and manage your pipeline to close more deals
        </p>
      </div>

      <div className={styles.metricsContainer}>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>
            {opportunities.length}
          </span>
          <span className={styles.metricLabel}>Active Opportunities</span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>
            ${opportunities.reduce((total, opp) => total + opp.value, 0).toLocaleString()}
          </span>
          <span className={styles.metricLabel}>Total Pipeline Value</span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>
            ${calculateWeightedPipeline(opportunities).toLocaleString()}
          </span>
          <span className={styles.metricLabel}>Weighted Pipeline</span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>
            {calculateConversionRate(opportunities)}%
          </span>
          <span className={styles.metricLabel}>Conversion Rate</span>
        </div>
      </div>

      <div className={styles.pipelineContainer}>
        <SalesPipeline 
          stages={stages}
          opportunities={opportunities}
          onOpportunityClick={handleOpportunityClick}
          className={styles.pipeline}
        />
      </div>
    </PageLayout>
  );
}

// Calculate weighted pipeline value based on opportunity probability
const calculateWeightedPipeline = (opportunities: OpportunityType[]): number => {
  return Math.round(opportunities.reduce((total, opp) => {
    return total + (opp.value * (opp.probability / 100));
  }, 0));
};

// Calculate a mock conversion rate (would typically come from backend)
const calculateConversionRate = (opportunities: OpportunityType[]): number => {
  const wonOpportunities = opportunities.filter(opp => opp.probability === 100).length;
  return opportunities.length > 0 
    ? Math.round((wonOpportunities / opportunities.length) * 100) 
    : 0;
};

// Default stages if none provided
const DEFAULT_STAGES: PipelineStageType[] = [
  { id: 'prospecting', name: 'Prospecting', order: 1 },
  { id: 'qualification', name: 'Qualification', order: 2 },
  { id: 'needs_analysis', name: 'Needs Analysis', order: 3 },
  { id: 'proposal', name: 'Proposal', order: 4 },
  { id: 'negotiation', name: 'Negotiation', order: 5 },
  { id: 'closed_won', name: 'Closed Won', order: 6 }
];

// Default opportunities if none provided
const DEFAULT_OPPORTUNITIES: OpportunityType[] = [
  {
    id: 'opp1',
    name: 'Enterprise Software Implementation',
    companyName: 'Acme Corporation',
    description: 'Full CRM implementation with custom integrations',
    value: 85000,
    stageId: 'proposal',
    probability: 65,
    closingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user1'
  },
  {
    id: 'opp2',
    name: 'Cloud Migration Project',
    companyName: 'TechFirm Inc.',
    description: 'Migration of on-premise systems to cloud infrastructure',
    value: 120000,
    stageId: 'needs_analysis',
    probability: 45,
    closingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user2'
  },
  {
    id: 'opp3',
    name: 'Annual License Renewal',
    companyName: 'Global Industries',
    description: 'Renewal of existing enterprise software licenses',
    value: 55000,
    stageId: 'negotiation',
    probability: 85,
    closingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user1'
  },
  {
    id: 'opp4',
    name: 'Team Training Package',
    companyName: 'Innovate Solutions',
    description: 'Custom training program for 50+ staff',
    value: 28000,
    stageId: 'closed_won',
    probability: 100,
    closingDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user3'
  },
  {
    id: 'opp5',
    name: 'Digital Transformation Consulting',
    companyName: 'Future Corp',
    description: 'Strategic consulting for digital transformation initiative',
    value: 95000,
    stageId: 'qualification',
    probability: 30,
    closingDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user2'
  },
  {
    id: 'opp6',
    name: 'Security Audit Services',
    companyName: 'SecureData Ltd',
    description: 'Comprehensive security audit and recommendations',
    value: 42000,
    stageId: 'prospecting',
    probability: 15,
    closingDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user3'
  }
];