import App from './App'

// #ifndef VUE3
console.log('main.js 不是vue3')
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
console.log('main.js 是vue3')
// 引入 uView UI
import uView from './uni_modules/vk-uview-ui';
export function createApp() {
  const app = createSSRApp(App)
  // 使用 uView UI
    app.use(uView)
  return {
    app
  }
}
// #endif