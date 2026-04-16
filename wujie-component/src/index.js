import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

let root = null;

function render(props) {
  const { container } = props || {};
  const dom = container ? container.querySelector('#root') : document.getElementById('root');
  root = createRoot(dom);
  root.render(<App />);
}

if (window.__POWERED_BY_WUJIE__) {
  window.__WUJIE_MOUNT = () => {
    render({});
  };
  window.__WUJIE_UNMOUNT = () => {
    root && root.unmount();
  };
} else {
  render({});
}
