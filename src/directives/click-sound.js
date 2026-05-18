import store from '@/store';

const handlers = new WeakMap();

export default {
  bind(el) {
    const handler = () => {
      store.dispatch('soundPlayClick');
    };
    handlers.set(el, handler);
    el.addEventListener('click', handler);
  },
  unbind(el) {
    const handler = handlers.get(el);
    if (handler) {
      el.removeEventListener('click', handler);
      handlers.delete(el);
    }
  },
};
