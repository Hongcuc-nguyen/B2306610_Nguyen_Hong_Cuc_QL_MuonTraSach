import './assets/css/main.css';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // <--- Bà thiếu dòng này nè

// Import thêm Bootstrap để giao diện đẹp luôn nhe
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';

const app = createApp(App);

app.use(router); // <--- Bà thiếu dòng này để kích hoạt Router nè

app.mount('#app');