import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ContactList } from './contact-list.js';
import type { ContactType } from './contact-type.js';
import styles from './contact-list.module.scss';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';

const mockContacts: ContactType[] = [
  {
    id: '1',
    name: 'Alice Wonderland',
    email: 'alice.wonderland@example.com',
    phone: '555-0101',
    company: 'Wonderland Enterprises',
    position: 'Chief Curiosity Officer',
    tags: ['VIP', 'Lead'],
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    lastContacted: '2023-10-26T10:00:00Z',
    status: 'active',
  },
];

describe('ContactList', () => {
  it('renders the title', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <ContactList contacts={mockContacts} title="Test Contacts" />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const titleElement = container.querySelector(`.${styles.title}`);
    expect(titleElement?.textContent).toBe('Test Contacts');
  });

  it('renders contact cards', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <ContactList contacts={mockContacts} title="Test Contacts" />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const contactCard = container.querySelector(`.${styles.contactCard}`);
    expect(contactCard).toBeInTheDocument();
  });

  it('renders "No contacts found" message when contacts array is empty', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <ContactList contacts={[]} title="Test Contacts" />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const emptyStateElement = container.querySelector(`.${styles.emptyState}`);
    expect(emptyStateElement?.textContent).toBe('No contacts found.');
  });
});