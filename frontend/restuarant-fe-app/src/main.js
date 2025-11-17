import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Import Quasar components individually
import { 
  Quasar, 
  Notify, 
  Dialog,
  QCard,
  QCardSection,
  QForm,
  QInput,
  QBtn,
  QSelect,
  QToggle,
  QTable,
  QTd,
  QBadge,
  QIcon,
  QLinearProgress,
  QDialog,
  QStepper,
  QStep,
  QList,
  QItem,
  QItemSection,
  QItemLabel,
  QLayout,
  QPageContainer,
  QTabPanels,
  QTabPanel,
  QTabs,
  QTab,
  QSeparator,
  QSpace
} from 'quasar'

// Quasar styles
import 'quasar/src/css/index.sass'
import '@quasar/extras/material-icons/material-icons.css'

// App
import App from './App.vue'
import router from './router'

// Global styles
import '@/assets/styles/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize Quasar with specific components
app.use(Quasar, {
  plugins: {
    Notify,
    Dialog
  },
  components: {
    QCard,
    QCardSection,
    QForm,
    QInput,
    QBtn,
    QSelect,
    QToggle,
    QTable,
    QTd,
    QBadge,
    QIcon,
    QLinearProgress,
    QDialog,
    QStepper,
    QStep,
    QList,
    QItem,
    QItemSection,
    QItemLabel,
    QLayout,
    QPageContainer,
    QTabPanels,
    QTabPanel,
    QTabs,
    QTab,
    QSeparator,
    QSpace
  },
  config: {
    brand: {
      primary: '#1976d2',
      secondary: '#26a69a',
      accent: '#9c27b0',
      positive: '#21ba45',
      negative: '#c10015',
      info: '#31ccec',
      warning: '#f2c037'
    },
    notify: {
      position: 'top-right',
      timeout: 3000
    }
  }
})

app.mount('#app')