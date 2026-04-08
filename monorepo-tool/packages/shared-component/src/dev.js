import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from './index';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
    <h2>UI Component Preview</h2>
    <Button type="primary">Primary Button</Button>
    <span style={{ margin: '0 10px' }}></span>
    <Button type="danger">Danger Button</Button>
  </div>
);
