
import { HashRouter } from 'react-router'

import AppRoutes from '../Routes/AppRoutes'
import Header from '../Components/elements/Header'

function App() {
  return (
    <HashRouter>
      <>
        <Header />
        <AppRoutes />
      </>
    </HashRouter>
  )
}

export default App
