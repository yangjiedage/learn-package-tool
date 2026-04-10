import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

let root = null;
let container = null;

function render(props) {
  const { container: propsContainer } = props;
  container = propsContainer 
    ? propsContainer.querySelector('#root') 
    : document.getElementById('root');
  
  root = createRoot(container);
  root.render(<App />);
}

if (!window.__POWERED_BY_QIANKUN__) {
  render({ container: null });
}

export async function bootstrap() {
  console.log('[pnpm-tool] bootstrap');
}

export async function mount(props) {
  console.log('[pnpm-tool] mount', props);
  render(props);
}

export async function unmount(props) {
  console.log('[pnpm-tool] unmount', props);
  if (root) {
    root.unmount();
    root = null;
  }
}
