import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import CatalogPage from './pages/CatalogPage'
import Home from './pages/Home'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App
