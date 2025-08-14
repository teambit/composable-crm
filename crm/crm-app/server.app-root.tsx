import ReactDOMServer from "react-dom/server";
// eslint-disable-next-line import/extensions
import { StaticRouter } from "react-router-dom/server.js";
import { MyCrmTheme } from "@my-crm/design.my-crm-theme";
import { CrmApp } from "./crm-app.js";

interface IRenderProps {
  path: string;
}
    
export const render = async ({ path }: IRenderProps) => {
  return ReactDOMServer.renderToString(
    <StaticRouter location={path}>
      <MyCrmTheme>
        <CrmApp />
      </MyCrmTheme>
    </StaticRouter>
  );
};
    
/**
 * implement loadScripts() to inject scripts to the head
 * during SSR.
 */
// export const loadScripts = async () => {
//   return '<script></script>';
// }