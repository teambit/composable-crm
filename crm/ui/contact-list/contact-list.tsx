import React from 'react';
import { Card } from '@my-crm/design.content.card';
import { Heading } from '@my-crm/design.typography.heading';
import { Paragraph } from '@my-crm/design.typography.paragraph';
import { Flex } from '@my-crm/design.layouts.flex';
import classNames from 'classnames';
import { ContactType } from './contact-type.js';
import styles from './contact-list.module.scss';

export type ContactListProps = {
  /**
   * Array of contacts to display
   */
  contacts: ContactType[];

  /**
   * Callback when a contact is selected
   */
  onSelectContact?: (contact: ContactType) => void;

  /**
   * Custom title for the contact list
   */
  title?: string;

  /**
   * Whether to display contacts in a grid layout
   * @default false
   */
  gridLayout?: boolean;

  /**
   * Custom class name for the container
   */
  className?: string;

  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function ContactList({
  contacts = [],
  onSelectContact,
  title = 'Contacts',
  gridLayout = false,
  className,
  style
}: ContactListProps) {
  const handleContactClick = (contact: ContactType) => {
    if (onSelectContact) {
      onSelectContact(contact);
    }
  };

  return (
    <div className={classNames(styles.container, className)} style={style}>
      <Heading level={3} className={styles.title}>{title}</Heading>
      
      <Flex 
        direction={gridLayout ? 'row' : 'column'}
        wrap={gridLayout ? 'wrap' : 'nowrap'}
        gap={gridLayout ? 'var(--spacing-default)' : 'var(--spacing-small)'}
        className={styles.contactsContainer}
      >
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <div
              key={contact.id}
              className={classNames(
                gridLayout ? styles.gridCard : undefined
              )}
              onClick={onSelectContact ? () => handleContactClick(contact) : undefined}
              onKeyDown={onSelectContact ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault(); // Prevent default action for space (scrolling) or enter (form submission)
                  handleContactClick(contact);
                }
              } : undefined}
              role={onSelectContact ? "button" : undefined}
              tabIndex={onSelectContact ? 0 : undefined}
            >
              <Card
                variant="outlined"
                interactive={!!onSelectContact} // Card applies its own interactive styling (hover, cursor)
                className={styles.contactCard} // styles.contactCard handles width: 100% and internal card appearance
              >
                <div className={styles.contactInfo}>
                  <Heading level={4} className={styles.contactName}>
                    {contact.name}
                  </Heading>
                  
                  <div className={styles.contactDetails}>
                    {contact.email && (
                      <div className={styles.detailItem}>
                        <span className={styles.detailIcon}>✉️</span>
                        <Paragraph element="span">{contact.email}</Paragraph>
                      </div>
                    )}
                    
                    {contact.phone && (
                      <div className={styles.detailItem}>
                        <span className={styles.detailIcon}>📞</span>
                        <Paragraph element="span">{contact.phone}</Paragraph>
                      </div>
                    )}
                    
                    {contact.company && (
                      <div className={styles.detailItem}>
                        <span className={styles.detailIcon}>🏢</span>
                        <Paragraph element="span">{contact.company}</Paragraph>
                      </div>
                    )}
                  </div>
                  
                  {contact.tags && contact.tags.length > 0 && (
                    <div className={styles.tags}>
                      {contact.tags.map((tag, index) => (
                        <span key={index} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </div>
          ))
        ) : (
          <div className={styles.emptyState}>
            <Paragraph>No contacts found.</Paragraph>
          </div>
        )}
      </Flex>
    </div>
  );
}