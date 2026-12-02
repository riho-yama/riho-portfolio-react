import Hero from '../components/top/Hero'
import Works from "../components/top/Works"
import How from "../components/top/How"
import Site from "../components/top/Site"
import About from "../components/top/About"

function Home() {
    return (
        <main className="content">
            <Hero />
            <Works />
            <How />
            <About />
            <Site />
        </main>
    )
}

export default Home