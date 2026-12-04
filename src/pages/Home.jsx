import { useState, useEffect } from 'react'

import Footer from "../components/layout/Footer"
import Header from "../components/layout/Header"
import Hero from "../components/top/Hero"
import Works from "../components/top/Works"
import How from "../components/top/How"
import Site from "../components/top/Site"
import About from "../components/top/About"



function Home() {
    const [started, setStarted] = useState(false)

    useEffect(() => {
        document.fonts.ready.then(() => {
            setStarted(true)
        })
    }, [])

    return (
        <>
            <Header home={true} started={started}/>
            <main className="content">
                <Hero started={started}/>
                <Works />
                <How />
                <About />
                <Site />
            </main>
            <Footer contact={true}/>
        </>
    )
}

export default Home