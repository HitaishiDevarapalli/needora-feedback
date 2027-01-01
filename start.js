'use strict';
document.getElementById('bar').append(logo());
document.getElementById('forms').append(...['customer', 'business', 'website', 'admin'].map((id) =>
  h('div', { class: 'pick' },
    h('a', { href: `/${id}` }, h('b', null, FORMS[id].name), h('span', null, FORMS[id].who)),
    h('a', { class: 'report', href: `/${id}#problem` }, 'Report a problem'))));
// Inside the app there is nothing to download.
if (document.referrer.startsWith('android-app://')) document.documentElement.classList.add('in-app');
