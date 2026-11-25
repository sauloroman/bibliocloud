import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BiblioCloudApp } from './BiblioCloudApp.tsx';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BiblioCloudApp />
  </StrictMode>
);
