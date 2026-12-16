import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes.jsx'
import Layout from './components/layout/Layout.jsx'

export default function App() {
  return <BrowserRouter><Layout><AppRoutes /></Layout></BrowserRouter>
}
