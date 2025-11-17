import { Quasar, Notify, Loading, Dialog } from 'quasar'

// Import icon libraries
import '@quasar/extras/material-icons/material-icons.css'

// Import Quasar css
import 'quasar/src/css/index.sass'

export default {
  install(app) {
    app.use(Quasar, {
      plugins: {
        Notify,
        Loading,
        Dialog
      },
      config: {
        notify: {},
        loading: {},
        loadingBar: {}
      }
    })
  }
}