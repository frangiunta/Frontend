
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/productos"
  },
  {
    "renderMode": 2,
    "route": "/carrito"
  },
  {
    "renderMode": 2,
    "route": "/ordenes"
  },
  {
    "renderMode": 2,
    "route": "/contacto"
  },
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 25116, hash: '2563eed5df8ce800e52ba79bf6f5b243f3e68713446b6f2b80cd2ed724acace0', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17632, hash: 'e7149edb6fb46b68d3b16bb6524f676f9a12637630b1d27d1fe2d2e7b0431a84', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'login/index.html': {size: 119692, hash: 'e6f5e87b6f2c7ef500a49d32270c1d34f7f5cc14de99a98345d3903f7b2f18f8', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'carrito/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/carrito_index_html.mjs').then(m => m.default)},
    'productos/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/productos_index_html.mjs').then(m => m.default)},
    'ordenes/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/ordenes_index_html.mjs').then(m => m.default)},
    'contacto/index.html': {size: 66146, hash: '50d648af0332d8f6afee3af7f873b0a62ff43087d6e0851ab3c4b9a40ab5e9af', text: () => import('./assets-chunks/contacto_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 70799, hash: '46b66dcf9543491985881a564956ebc4a187b6391aec5e3acbcc186eaa5acb35', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'styles-OPUTW5UJ.css': {size: 8043, hash: 'i68XcmjPijU', text: () => import('./assets-chunks/styles-OPUTW5UJ_css.mjs').then(m => m.default)}
  },
};
