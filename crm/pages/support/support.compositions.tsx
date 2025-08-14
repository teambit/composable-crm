import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { Support } from './support.js';

export const BasicSupportPage = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Support />
      </MyCrmTheme>
    </MemoryRouter>
  );
};

export const SupportPageWithCustomStyling = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <Support
          className="custom-support-page-wrapper"
          style={{
            border: '2px dashed var(--colors-primary-default)',
            padding: 'var(--spacing-xs)',
            backgroundColor: 'var(--colors-surface-tertiary)',
          }}
        />
      </MyCrmTheme>
    </MemoryRouter>
  );
};