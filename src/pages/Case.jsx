import { useParams } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

function Case() {
    const { slug } = useParams()

    return (
        <>
            <Header/>
            <main>
                <p>ここは{ slug }のケースページです</p>
            </main>
            <Footer/>
        </>
    )
}

export default Case