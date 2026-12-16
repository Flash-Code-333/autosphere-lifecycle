import { createRoot } from 'react-dom/client';

const roots = new Map();

export function mountReact(hostEl, element) {
  if (!hostEl) return null;
  let root = roots.get(hostEl);
  if (!root) {
    root = createRoot(hostEl);
    roots.set(hostEl, root);
  }
  root.render(element);
  return root;
}

export function unmountReact(hostEl) {
  if (!hostEl) return;
  const root = roots.get(hostEl);
  if (root) {
    root.unmount();
    roots.delete(hostEl);
  }
}

export function unmountReactIn(container) {
  if (!container) return;
  for (const [hostEl, root] of roots.entries()) {
    if (!hostEl.isConnected || container.contains(hostEl)) {
      root.unmount();
      roots.delete(hostEl);
    }
  }
}
