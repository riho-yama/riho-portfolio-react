import { useParams,Link } from 'react-router-dom'
import { caseStudies } from '../data/cases'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

function Case() {
    const { slug } = useParams()
    const c = caseStudies.find((item) => item.slug === slug) 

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
            <Header />
            <main>
                <p>CASE {c.num}</p>
                <h1>{c.title}</h1>
                <p>{c.lead}</p>
            </main>
            <Footer />
        </>
    )
}

export default Case