
import { Routes, Route } from 'react-router'

import HomePage from '../Pages/HomePage'
import WarhammerPage from '../Pages/WarhammerPage'
import CharactersPage from '../Pages/CharactersPage'
import EquipmentPage from '../Pages/EquipmentPage'
import NotFoundPage from '../Pages/NotFoundPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/warhammer"
        element={<WarhammerPage />}
      />

      <Route
        path="/warhammer/characters"
        element={<CharactersPage />}
      />

      <Route
        path="/warhammer/equipment"
        element={<EquipmentPage />}
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
