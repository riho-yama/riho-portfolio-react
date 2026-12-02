import Hero from '../components/top/Hero'
import How from "../components/top/How"
import Site from "../components/top/Site"

function Home() {
    return (
        <main className="content">
            <Hero />
            <How />
            <Site />
        </main>
    )
}

export default Home