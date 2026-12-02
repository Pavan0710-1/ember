import { play, revealPhoto } from './reveal.js';
import { ordering, reservation } from './content.js';
import { url } from './routes.js';
import { dateKey, nextDate, dateLabel, timeLabel, slots, money, product, validCart, cartRows, total } from './model.js';

const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const toast = one('.toast');
let toastTimer;

function announce(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 3200);
}

const mobileToggle = one('.mobile-toggle');
const mobileMenu = one('#mobile-nav');
function showNavigation(open) {
  mobileMenu.hidden = !open;
  if (open) {
    play(mobileMenu, [{ clipPath: 'inset(0 0 95% 0)' }, { clipPath: 'inset(0)' }], 410);
    all('a', mobileMenu).forEach((link, index) => play(link, [{transform:'translateX(-18px)'},{transform:'none'}], 370, index * 26));
  }
  mobileToggle.setAttribute('aria-expanded', String(open));
  mobileToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
mobileToggle.addEventListener('click', () => showNavigation(mobileMenu.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    showNavigation(false);
    mobileToggle.focus();
  }
});
window.matchMedia('(max-width: 800px)').addEventListener('change', event => {
  if (!event.matches) showNavigation(false);
});

all('[data-menu]').forEach(section => {
  const bar = one('[data-filters]', section);
  if (!bar) return;
  const groups = all('[data-menu-group]', section);
  const category = one('[data-category]', bar);
  const diet = one('[data-diet]', bar);
  const update = () => {
    let count = 0;
    groups.forEach(group => {
      const dishes = all('[data-dish]', group);
      dishes.forEach(dish => {
        dish.hidden = Boolean(category.value && dish.dataset.category !== category.value ||
          diet?.value && !dish.dataset.diet.split('|').includes(diet.value));
        if (!dish.hidden) count++;
      });
      group.hidden = dishes.every(dish => dish.hidden);
    });
    one('[data-filter-total]', bar).textContent = count + (count === 1 ? ' item' : ' items');
    one('[data-menu-empty]', section).hidden = count > 0;
  };
  bar.addEventListener('change', () => {
    update();
    all('[data-dish]:not([hidden])', section).forEach((row, index) => {
      play(row, [{transform: 'translateY(12px)', clipPath: 'inset(0 0 48% 0)'}, {transform: 'none', clipPath: 'inset(0)'}], 440, Math.min(index, 4) * 35);
    });
  });
  update();
  bar.hidden = false;
});

const qr = one('[data-qr]');
if (qr) {
  const menuUrl = new URL(url('qr'), window.location.origin).href;
  const copy = one('[data-copy]', qr);
  const image = one('[data-qr-image]', qr);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(menuUrl);
      announce('Menu link copied.');
    } catch {
      announce('Copy the address from your browser to share the menu.');
    }
  });
  copy.disabled = false;
  import('qrcode').then(async ({ default: code }) => {
    image.src = await code.toDataURL(menuUrl, { margin: 2, width: 284 });
    image.hidden = false;
  }).catch(() => announce('The QR code could not be created. Copy the menu link to share it.'));
}

const gallery = one('[data-gallery]');
if (gallery) {
  const dialog = one('dialog', gallery);
  const links = all('[data-gallery-image]', gallery);
  const close = one('.lightbox-close', dialog);
  let selected = 0;
  let trigger;
  function show(index) {
    const direction = index < selected ? -1 : 1;
    selected = (index + links.length) % links.length;
    const link = links[selected];
    const photograph = one('img', dialog);
    photograph.src = link.href;
    revealPhoto(photograph, direction);
    photograph.alt = link.dataset.alt;
    one('#lightbox-title', dialog).textContent = link.dataset.description;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    show(index);
    dialog.showModal();
    close.focus();
  }));
  one('[data-prev]', dialog).addEventListener('click', () => show(selected - 1));
  one('[data-next]', dialog).addEventListener('click', () => show(selected + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger?.focus());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(selected - 1);
    if (event.key === 'ArrowRight') show(selected + 1);
  });
}

const cartKey = 'ember-demo-cart-v1';

function readCart() {
  try { return validCart(JSON.parse(localStorage.getItem(cartKey))); }
  catch { return {}; }
}

let cart = readCart();
let checkoutComplete = false;
const cartSection = one('[data-cart]');
const counts = all('[data-cart-count]');

function saveCart() {
  try { localStorage.setItem(cartKey, JSON.stringify(cart)); }
  catch { announce('Cart storage unavailable on this device.'); }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderCart(focus) {
  const rows = cartRows(cart);
  const quantity = rows.reduce((sum, item) => sum + item.quantity, 0);
  counts.forEach(badge => {
    badge.hidden = !quantity;
    badge.textContent = quantity;
    badge.parentElement.setAttribute('aria-label', quantity ? `Your cart, ${quantity} ${quantity === 1 ? 'item' : 'items'}` : 'Your cart');
  });
  if (!cartSection) return;
  const list = one('[data-cart-items]', cartSection);
  const sum = one('[data-cart-total]', cartSection);
  const checkout = one('[data-checkout]', cartSection);
  list.replaceChildren();
  rows.forEach(item => {
    const row = element('article', undefined, 'cart-row');
    const info = element('div');
    info.append(element('h3', item.name), element('p', money(item.price) + ' each', 'fine'));
    const stepper = element('div', undefined, 'quantity');
    const makeButton = (symbol, delta, label) => {
      const button = element('button', symbol);
      button.type = 'button';
      button.dataset.step = item.id;
      button.dataset.delta = delta;
      button.setAttribute('aria-label', label + ' ' + item.name);
      button.disabled = delta > 0 && item.quantity >= ordering.maxItemQuantity;
      return button;
    };
    stepper.append(makeButton('−', -1, 'Remove one'), element('span', item.quantity), makeButton('+', 1, 'Add one'));
    row.append(info, stepper);
    list.append(row);
  });
  one('[data-cart-empty]', cartSection).hidden = !!rows.length || checkoutComplete;
  sum.hidden = !rows.length;
  one('strong', sum).textContent = money(total(rows));
  checkout.hidden = !rows.length && !checkoutComplete;
  const pickup = one('[data-pickup]', checkout);
  const recipient = one('[data-recipient]', checkout);
  pickup.hidden = !rows.some(row => row.type === 'food');
  recipient.hidden = !rows.some(row => row.type === 'voucher');
  one('select', pickup).disabled = pickup.hidden;
  one('input', recipient).disabled = recipient.hidden;
  if (focus) {
    const buttons = all('[data-step]:not(:disabled)', list);
    const target = buttons.find(button => button.dataset.step === focus.id && Number(button.dataset.delta) === focus.delta) ||
      buttons.find(button => button.dataset.step === focus.id) || buttons[0] || one('.cart-links a', cartSection);
    target?.focus();
  }
}

function updateQuantity(id, delta, focus = false) {
  const item = product(id);
  if (!item) return;
  const quantity = (cart[id] || 0) + delta;
  if (quantity > ordering.maxItemQuantity) {
    announce('Maximum quantity reached for this item.');
    return;
  }
  if (quantity <= 0) delete cart[id];
  else cart[id] = quantity;
  saveCart();
  renderCart(focus ? { id, delta } : undefined);
  announce(quantity <= 0 ? item.name + ' removed.' : delta > 0 ? item.name + ' added to the demo cart.' : item.name + ' quantity updated.');
}

all('[data-add]').forEach(button => {
  button.addEventListener('click', () => updateQuantity(button.dataset.add, 1));
  button.disabled = false;
});
const voucher = one('[data-add-voucher]');
if (voucher) {
  voucher.addEventListener('click', () => updateQuantity('voucher-' + one('[name=amount]:checked').value, 1));
  voucher.disabled = false;
}
cartSection?.addEventListener('click', event => {
  const button = event.target.closest('[data-step]');
  if (button) updateQuantity(button.dataset.step, Number(button.dataset.delta), true);
});
window.addEventListener('storage', event => {
  if (event.key !== cartKey) return;
  cart = readCart();
  renderCart();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    cart = readCart();
    renderCart();
  }
});
renderCart();

const successTitles = {
  reservation: 'Demo reservation confirmed',
  event: 'Demo event enquiry complete',
  contact: 'Demo message complete',
  checkout: 'Demo order confirmed',
};
const references = { reservation: 'TABLE', event: 'EVENT', contact: 'MSG', checkout: 'ORDER' };

const fieldLabels = {
  flight:'Drink pairing', experience:'Dining experience', date: 'Date', time: 'Time', guests: 'Guests', seating: 'Seating', occasion: 'Occasion',
  dietary: 'Dietary requirements', event: 'Event type', details: 'Event details', message: 'Message',
  name: 'Name', email: 'Email', phone: 'Phone', pickup: 'Pickup time', recipient: 'Voucher recipient',
};
const form = one('[data-demo-form]');
if (form) {
  const kind = form.dataset.demoForm;
  if(kind === 'reservation'){
    const params=new URLSearchParams(location.search);
    for(const [query,name] of [['experience','experience'],['seat','seating'],['flight','flight']]){
      const field=form.elements.namedItem(name), value=params.get(query);
      if([...field.options].some(o=>o.value===value))field.value=value;
    }
  }
  const fields = one('[data-form-fields]', form);
  const review = one('[data-form-review]', form);
  const success = one('[data-form-success]', form);
  const submit = one('[type=submit]', form);
  const date = one('[name=date]', form);
  const time = one('[name=time]', form);
  let reviewedCart;

  function updateDates() {
    if (!date) return;
    date.min = dateKey();
    if (time) date.max = nextDate(date.min, reservation.windowDays);
  }
  function updateTimes() {
    if (!time) return;
    const previous = time.value;
    const available = slots(date.value);
    date.setCustomValidity(date.value && !available.length ? 'No demo seating times are available for this date. Please choose another date.' : '');
    const placeholder = new Option(date.value && !available.length ? 'No times available' : date.value ? 'Select a time' : 'Choose a date first', '');
    time.replaceChildren(placeholder, ...available.map(value => new Option(timeLabel(value), value)));
    time.disabled = !available.length;
    if (available.includes(previous)) time.value = previous;
  }
  function show(stage, focus = true) {
    [fields, review, success].forEach(section => { section.hidden = stage !== section; });
    if (focus) {
      if (stage === fields) one('input, select, textarea', fields)?.focus();
      else stage.focus();
      stage.scrollIntoView({ block: 'nearest' });
    }
  }
  const nextStep = one('[data-details-next]', form);
  function guestStep(open) {
    if (!nextStep) return;
    one('[data-evening]', form).hidden = open;
    one('[data-contact-step]', form).hidden = !open;
    nextStep.hidden = open;
    one('[data-evening-back]', form).hidden = !open;
    submit.hidden = !open;
  }
  if (nextStep) {
    guestStep(false);
    nextStep.onclick = () => {
      updateDates();
      updateTimes();
      for (const field of all('input, select', one('[data-evening]', form))) {
        if (!field.reportValidity()) return;
      }
      guestStep(true);
      form.elements.namedItem('name').focus();
    };
    one('[data-evening-back]', form).onclick = () => { guestStep(false); date.focus(); };
  }
  function addSummary(list, label, value) {
    const row = element('div');
    row.append(element('dt', label), element('dd', value));
    list.append(row);
  }
  date?.addEventListener('input', updateTimes);
  date?.addEventListener('change', updateTimes);
  updateDates();
  updateTimes();

  form.addEventListener('submit', event => {
    event.preventDefault();
    updateDates();
    updateTimes();
    if (!form.reportValidity()) return;
    const rows = cartRows(cart);
    if (kind === 'checkout' && !rows.length) return;
    const summary = one('[data-summary]', review);
    summary.replaceChildren();
    if (kind === 'checkout') {
      reviewedCart = JSON.stringify(cart);
      rows.forEach(item => addSummary(summary, item.quantity + ' × ' + item.name, money(item.quantity * item.price)));
      addSummary(summary, 'Total (AUD)', money(total(rows)));
    }
    for (const [key, value] of new FormData(form)) {
      if (!value.trim()) continue;
      const display = key === 'date' ? dateLabel(value) : key === 'time' ? timeLabel(value) : value;
      addSummary(summary, fieldLabels[key] || key, display);
    }
    show(review);
  });
  one('[data-edit]', form).addEventListener('click', () => { guestStep(false); show(fields); });
  one('[data-confirm]', form).addEventListener('click', () => {
    if (kind === 'checkout' && reviewedCart !== JSON.stringify(cart)) {
      show(fields);
      announce('Your cart changed. Review it before confirming.');
      return;
    }
    if (time && !slots(date.value).includes(time.value)) {
      guestStep(false);
      show(fields);
      updateDates();
      updateTimes();
      announce('That time is no longer available. Choose a new demo time.');
      return;
    }
    const reference = Math.random().toString(36).slice(2, 8).toUpperCase();
    one('[data-success-title]', success).textContent = successTitles[kind];
    one('[data-reference]', success).textContent = `Demo reference ${references[kind]}-${reference}`;
    form.reset();
    one('[data-summary]', review).replaceChildren();
    if (kind === 'checkout') {
      checkoutComplete = true;
      cart = {};
      saveCart();
      renderCart();
    }
    show(success);
  });
  one('[data-reset]', form).addEventListener('click', () => {
    form.reset();
    guestStep(false);
    updateDates();
    updateTimes();
    if (kind === 'checkout') {
      checkoutComplete = false;
      renderCart();
      show(fields, false);
      one('.cart-links a', cartSection)?.focus();
    } else {
      show(fields);
    }
  });
  submit.disabled = false;
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
let animationModule;
function activateMotion() {
  if (motion.matches) {
    animationModule?.stop();
    return;
  }
  if (one('.hero, .media-reveal')) {
    import('./motion.js').then(module => {
      animationModule = module;
      if (!motion.matches) module.start();
    }).catch(() => {});
  }
}
motion.addEventListener('change', activateMotion);
activateMotion();
