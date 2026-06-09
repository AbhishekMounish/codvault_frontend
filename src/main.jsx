import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import App from './App.jsx'

import { AuthProvider } from './authcontext.jsx'
import ProjectRoutes from './routes.jsx'
import { BrowserRouter as Router} from 'react-router-dom'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MantineProvider defaultColorScheme="dark">
      <AuthProvider>
        <Router>
          <ProjectRoutes />
        </Router>
      </AuthProvider>
    </MantineProvider>
  </StrictMode>
);
