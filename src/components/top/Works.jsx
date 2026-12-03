import { cases, others } from '../../data/works'
import WorkCard from './WorkCard'

function Works() {
    return (

        <section className="sec works" id="works">
            <div className="inner js-active">
                <h2 className="sec_ttl fadein"><span className="num">01</span>Works</h2>
                <ul className="works_list">
                    {cases.map((item) => (
                        <WorkCard key={item.slug} item={item}/>
                    ))}
                </ul> 

                <div className="others">
                    <p className="others_lead fadein">ほかに、アパレルやコスメを中心に70本以上のLPを担当。うち約10件はディレクターからの指名、SANKOU! 掲載6件。</p>
                    <ul className="others_list js-active">
                        {others.map((item) => (
                        <li className="others_item" key={item.url}>
                            <a href={item.url} className="others_link" target="_blank" rel="noopener">
                                <span className="others_client">{item.client}</span>
                                <span className="others_ttl">{item.title}</span>
                                <span className="others_arrow" aria-hidden="true"><span className="others_arrow-inner">↗</span></span>
                                <span className="visually_hidden">（新しいタブで開く）</span>
                            </a>
                        </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

    )
}

export default Works
