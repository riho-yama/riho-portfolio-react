
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import Case from "./pages/Case"


function App() { 
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/works/:slug" element={<Case />}/>
            </Routes>
        </>
    )
 }

export default App