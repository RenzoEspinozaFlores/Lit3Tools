import { createApp } from 'vue'
import App from './App.vue'
import router from '@/core/router'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { VPie } from 'vuetify/labs/components'

// Material Icons
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components:{
    ...components,
    VPie
  },
  directives,
})

createApp(App)
  .use(router)
  .use(vuetify)
  .mount('#app')
