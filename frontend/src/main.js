import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index.js';
import './style.css';

// Create Vue app instance
const app = createApp(App);

// Use router
app.use(router);

// Mount app
app.mount('#app');

// Error handling
app.config.errorHandler = (err, instance, info) => {
  console.error('Global error:', err);
  console.error('Error info:', info);
};
