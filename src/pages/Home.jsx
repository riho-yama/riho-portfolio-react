import Hero from '../components/top/Hero'
import How from "../components/top/How"
import Site from "../components/top/Site"
import About from "../components/top/About"

function Home() {
    return (
        <main className="content">
            <Hero />
            <How />
            <About />
            <Site />
        </main>
    )
}

export default Home