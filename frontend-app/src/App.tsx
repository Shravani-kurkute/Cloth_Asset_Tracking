import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  )
}

export default App
