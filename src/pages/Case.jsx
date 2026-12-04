import { useParams,Link } from 'react-router-dom'
import { caseStudies } from '../data/cases'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import CaseStudy from '../components/case/CaseStudy'
import { useState,useEffect } from 'react'

function Case() {
    const { slug } = useParams()
    const c = caseStudies.find((item) => item.slug === slug) 

    const [started, setStarted] = useState(false)

    useEffect(() => {
        document.fonts.ready.then(() => {
            setStarted(true)
        })
    }, [])

    if (!c) {
        return (
            <>
                <Header />
                <main>
                    <p>ページが見つかりませんでした。</p>
                    <Link to="/">トップページへ戻る</Link>
                </main>
                <Footer />
            </>
        )
    }

    return (
        <>
            <Header started={started}/>
            <main>
                <CaseStudy c={c} started={started}/>
            </main>
            <Footer />
        </>
    )
}

export default Case