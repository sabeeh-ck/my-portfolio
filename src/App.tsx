import { Routes, Route, Navigate } from 'react-router-dom'
import Index from './pages/Index.js'

const App = () => (
    <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
)

export default App
