import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import ElementPlus from 'element-plus';
import Alert from '../Alert.vue';
import { useAlertStore } from '@/stores/alerts';

describe('Alert', () => {
  it('renders the alerts held in the store', () => {
    const pinia = createPinia();
    setActivePinia(pinia);
    const store = useAlertStore();
    store.success('Record saved');
    store.error('Request failed');

    const wrapper = mount(Alert, { global: { plugins: [pinia, ElementPlus] } });

    expect(wrapper.findAll('.el-alert')).toHaveLength(2);
    expect(wrapper.text()).toContain('Record saved');
    expect(wrapper.text()).toContain('Request failed');
  });
});
