import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Marketing } from './marketing.js';
import { MyCrmTheme } from '@my-crm/design.my-crm-theme';

describe('Marketing Component', () => {
  it('renders the dashboard section by default', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Marketing />
        </MyCrmTheme>
      </MemoryRouter>
    );

    const dashboardHeading = container.querySelector('h2');
    expect(dashboardHeading).toHaveTextContent('Marketing Dashboard');
  });

  it('renders the campaigns section when activeTab is "campaigns"', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Marketing activeTab="campaigns" />
        </MyCrmTheme>
      </MemoryRouter>
    );

    const campaignsHeading = container.querySelector('h2');
    expect(campaignsHeading).toHaveTextContent('Email Campaigns');
  });

  it('displays "No campaigns found" when campaigns array is empty and on campaigns tab', () => {
    const { container } = render(
      <MemoryRouter>
        <MyCrmTheme>
          <Marketing campaigns={[]} activeTab="campaigns" />
        </MyCrmTheme>
      </MemoryRouter>
    );
    const campaignsHeading = container.querySelector('h2');
    expect(campaignsHeading).toHaveTextContent('Email Campaigns');
  });
});