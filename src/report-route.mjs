export function reportRoute(method, path) {
  if (method !== 'GET') return null;
  if (path === '/' || path === '/repo-time-machine.html') return { file: 'repo-time-machine.html', type: 'text/html;charset=utf-8' };
  if (path === '/repo-time-machine.json') return { file: 'repo-time-machine.json', type: 'application/json;charset=utf-8' };
  return null;
}
