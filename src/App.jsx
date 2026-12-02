import Footer from "./components/layout/Footer"
import Header from "./components/layout/Header"

function App() { 
    return (
        <>
            <Header home={true} />
            <h1 className="heading">テスト</h1>
            <Footer contact={true} />
        </>
    )
 }

export default App