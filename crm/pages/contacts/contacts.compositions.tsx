import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { Contacts } from './contacts.js';

export const BasicContactsPage = () => {
  return (
    <MemoryRouter>
      <Contacts />
    </MemoryRouter>
  );
};

export const StyledContactsPage = () => {
  return (
    <MemoryRouter>
      <Contacts
        className="custom-contacts-page-wrapper"
        style={{
          border: '3px dashed var(--colors-primary-default)',
          padding: 'var(--spacing-small)', // To ensure the border is visible around the PageLayout
          backgroundColor: 'var(--colors-surface-tertiary)', // To show style prop is working
        }}
      />
    </MemoryRouter>
  );
};