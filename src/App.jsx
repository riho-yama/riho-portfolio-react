
import { Routes, Route } from 'react-router-dom'
import ScrollManager from './components/layout/ScrollManager'
import Home from "./pages/Home"
import Case from "./pages/Case"


function App() { 
    return (
        <>
            <ScrollManager />
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/works/:slug" element={<Case />}/>
            </Routes>
        </>
    )
 }

export default App