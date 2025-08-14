import React from 'react';
import { Card } from '@my-crm/design.content.card';
import { Heading } from '@my-crm/design.typography.heading';
import { Paragraph } from '@my-crm/design.typography.paragraph';
import { Flex } from '@my-crm/design.layouts.flex';
import classNames from 'classnames';
import styles from './sales-pipeline.module.scss';
import { OpportunityType } from './opportunity-type.js';
import { PipelineStageType } from './pipeline-stage-type.js';

export type SalesPipelineProps = {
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
   * Custom class name for styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

// Default values for the component
const DEFAULT_STAGES: PipelineStageType[] = [
  { id: 'lead', name: 'Lead', order: 1 },
  { id: 'qualification', name: 'Qualification', order: 2 },
  { id: 'proposal', name: 'Proposal', order: 3 },
  { id: 'negotiation', name: 'Negotiation', order: 4 },
  { id: 'closed_won', name: 'Closed Won', order: 5 },
  { id: 'closed_lost', name: 'Closed Lost', order: 6 }
];

const DEFAULT_OPPORTUNITIES: OpportunityType[] = [
  {
    id: '1',
    name: 'New Software Implementation',
    companyName: 'Acme Corp',
    description: 'Complete ERP system implementation for manufacturing division',
    value: 85000,
    stageId: 'proposal',
    probability: 65,
    closingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user1'
  },
  {
    id: '2',
    name: 'Service Contract Renewal',
    companyName: 'TechGiant Inc',
    description: 'Annual maintenance contract for cloud services',
    value: 45000,
    stageId: 'negotiation',
    probability: 80,
    closingDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user2'
  },
  {
    id: '3',
    name: 'Hardware Upgrade',
    companyName: 'Global Solutions',
    description: 'Server and network infrastructure upgrade',
    value: 120000,
    stageId: 'qualification',
    probability: 40,
    closingDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user3'
  },
  {
    id: '4',
    name: 'Mobile App Development',
    companyName: 'Startup Innovators',
    description: 'Custom mobile application for field service management',
    value: 65000,
    stageId: 'lead',
    probability: 25,
    closingDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user1'
  },
  {
    id: '5',
    name: 'Data Migration Project',
    companyName: 'Finance Plus',
    description: 'Migrating legacy system data to new cloud platform',
    value: 35000,
    stageId: 'closed_won',
    probability: 100,
    closingDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user4'
  },
  {
    id: '6',
    name: 'Training Services Package',
    companyName: 'Regional Health',
    description: 'Staff training for new compliance software',
    value: 28000,
    stageId: 'closed_lost',
    probability: 0,
    closingDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user2'
  },
  {
    id: '7',
    name: 'Security Audit',
    companyName: 'Bank of Commerce',
    description: 'Complete cybersecurity assessment and remediation',
    value: 55000,
    stageId: 'proposal',
    probability: 70,
    closingDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user3'
  },
  {
    id: '8',
    name: 'Cloud Migration',
    companyName: 'Retail Chain Inc',
    description: 'Moving on-premise infrastructure to AWS',
    value: 150000,
    stageId: 'negotiation',
    probability: 85,
    closingDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    ownerId: 'user1'
  }
];


export function SalesPipeline({
  stages = DEFAULT_STAGES,
  opportunities = DEFAULT_OPPORTUNITIES,
  onOpportunityClick,
  className,
  style
}: SalesPipelineProps) {
  const handleOpportunityClickInternal = (opportunityId: string) => {
    if (onOpportunityClick) {
      onOpportunityClick(opportunityId);
    }
  };

  // Group opportunities by stage
  const opportunitiesByStage = stages.reduce<Record<string, OpportunityType[]>>((acc, stage) => {
    acc[stage.id] = opportunities.filter(opp => opp.stageId === stage.id);
    return acc;
  }, {});

  return (
    <div className={classNames(styles.pipelineContainer, className)} style={style}>
      <Flex className={styles.pipeline} gap="var(--spacing-default)">
        {stages.map(stage => (
          <div key={stage.id} className={styles.stage}>
            <div className={styles.stageHeader}>
              <Heading level={4} className={styles.stageTitle}>
                {stage.name}
              </Heading>
              <span className={styles.stageCount}>
                {opportunitiesByStage[stage.id]?.length || 0}
              </span>
            </div>
            <div className={styles.stageValue}>
              {formatCurrency(calculateStageValue(opportunitiesByStage[stage.id] || []))}
            </div>
            <div className={styles.opportunities}>
              {opportunitiesByStage[stage.id]?.map(opportunity => (
                <div
                  key={opportunity.id}
                  onClick={onOpportunityClick ? () => handleOpportunityClickInternal(opportunity.id) : undefined}
                  style={onOpportunityClick ? { cursor: 'pointer' } : undefined}
                  role={onOpportunityClick ? 'button' : undefined}
                  tabIndex={onOpportunityClick ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (onOpportunityClick && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleOpportunityClickInternal(opportunity.id);
                    }
                  }}
                >
                  <Card 
                    variant="outlined" 
                    interactive={!!onOpportunityClick}
                    className={classNames(
                      styles.opportunityCard,
                      { [styles.highValue]: opportunity.value >= 50000 }
                    )}
                  >
                    <div className={styles.opportunityHeader}>
                      <div className={styles.opportunityTitle}>{opportunity.name}</div>
                      <div className={styles.opportunityCompany}>{opportunity.companyName}</div>
                    </div>
                    <div className={styles.opportunityDetails}>
                      <Paragraph className={styles.opportunityDescription}>
                        {opportunity.description}
                      </Paragraph>
                      <div className={styles.opportunityMeta}>
                        <div className={styles.opportunityValue}>
                          {formatCurrency(opportunity.value)}
                        </div>
                        <div className={styles.opportunityDueDate}>
                          {formatDueDate(opportunity.closingDate)}
                        </div>
                      </div>
                      <div 
                        className={classNames(styles.opportunityProbability, 
                          getProbabilityClass(opportunity.probability)
                        )}
                      >
                        {opportunity.probability}% Probability
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
              {(!opportunitiesByStage[stage.id] || opportunitiesByStage[stage.id].length === 0) && (
                <div className={styles.emptyStage}>
                  <Paragraph>No opportunities in this stage</Paragraph>
                </div>
              )}
            </div>
          </div>
        ))}
      </Flex>
    </div>
  );
}

// Helper function to calculate total value of opportunities in a stage
function calculateStageValue(opportunitiesInStage: OpportunityType[]): number {
  return opportunitiesInStage.reduce((sum, opp) => sum + opp.value, 0);
}

// Helper function to format currency
function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

// Helper function to format due date with relative time
function formatDueDate(date: string): string {
  const dueDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize today to the beginning of the day
  const dueDateTime = new Date(dueDate);
  dueDateTime.setHours(0,0,0,0); // Normalize due date to the beginning of the day

  const diffTime = dueDateTime.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return `Overdue by ${Math.abs(diffDays)} days`;
  }
  
  if (diffDays === 0) {
    return 'Due today';
  }
  
  if (diffDays === 1) {
    return 'Due tomorrow';
  } 
  
  if (diffDays < 30) {
    return `Due in ${diffDays} days`;
  }
  
  return dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Helper function to get CSS class based on probability
function getProbabilityClass(probability: number): string {
  if (probability >= 75) {
    return styles.highProbability;
  } 
  
  if (probability >= 50) {
    return styles.mediumProbability;
  } 
  
  if (probability >= 25) {
    return styles.lowProbability;
  }
  return styles.veryLowProbability;
}