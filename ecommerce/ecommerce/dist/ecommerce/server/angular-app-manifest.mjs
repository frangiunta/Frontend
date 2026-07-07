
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
    'index.csr.html': {size: 25116, hash: '9ed5faf564f95bb2cdf4743dcddde3900b9ff08ea2fda11b5f7c78118b27c150', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17632, hash: '5f10847ea72bd5043c95bdbc89fbacaaea31bb7cf8da2c01f18fab6dd96c6a75', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 61168, hash: '90ffdf45e619a34e01ba56978bff911ad5c18beb82aedb5ae086451e216296b0', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'productos/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/productos_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 119692, hash: '211c2953e81aea24b65ab65408e5cef60b92f4d7a1174e1c690369af6937e476', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'ordenes/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/ordenes_index_html.mjs').then(m => m.default)},
    'contacto/index.html': {size: 66146, hash: 'db6338b8d63846062a15a8b0e1cf8791064bb2ad093831f3be44770c970506ef', text: () => import('./assets-chunks/contacto_index_html.mjs').then(m => m.default)},
    'carrito/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/carrito_index_html.mjs').then(m => m.default)},
    'styles-OPUTW5UJ.css': {size: 8043, hash: 'i68XcmjPijU', text: () => import('./assets-chunks/styles-OPUTW5UJ_css.mjs').then(m => m.default)}
  },
};
