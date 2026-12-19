
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/my-portfolio/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/my-portfolio"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5179, hash: 'da0c0c2fb8f8dff243140ffb5c8a9f45d70578ca2eb43f10f95e2ba96a9642b8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1014, hash: '984930dcad0ad37edcf2add08c6e397b8fe027a40eb55c9afe46b6a90a6c1770', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 45840, hash: 'bdd36cd9c7faacf125242d36b48d197e8c25a35e7082570a92f6e870dbb453ec', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5A6YJRU5.css': {size: 315828, hash: '26GR3Xrz27Y', text: () => import('./assets-chunks/styles-5A6YJRU5_css.mjs').then(m => m.default)}
  },
};
