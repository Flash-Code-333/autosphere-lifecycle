import { createRoot } from 'react-dom/client';

const roots = new WeakMap();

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
