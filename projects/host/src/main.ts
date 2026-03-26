import { loadManifest } from '@angular-architects/module-federation';

loadManifest('/mf.manifest.json')
  .catch((err) => {
    console.error('Failed to load module federation manifest', err);
    return Promise.resolve();
  })
  .then(() => import('./bootstrap'))
  .catch((err) => console.error(err));
