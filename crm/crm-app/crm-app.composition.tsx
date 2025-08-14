import { MyCrmTheme } from '@my-crm/design.my-crm-theme';
import { MemoryRouter } from 'react-router-dom';
import { CrmApp } from "./crm-app.js";
    
export const CrmAppBasic = () => {
  return (
    <MemoryRouter>
      <MyCrmTheme>
        <CrmApp />
      </MyCrmTheme>
    </MemoryRouter>
  );
}