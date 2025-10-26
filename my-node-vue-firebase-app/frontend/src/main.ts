import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from './store';
import { initializeApp } from 'firebase/app';
import firebaseConfig from './firebase/config';

const app = createApp(App);

// Initialize Firebase
initializeApp(firebaseConfig);

app.use(router);
app.use(store);
app.mount('#app');