import {Link} from 'react-router-dom'

function WorkCard ({ item }) {
    const imgDir = `/assets/img/works/${item.slug}`
    const content = (
        <>
        <div className={`works_media${item.thumb ? '' : ' placeholder'}`}>
                <span className="works_num en">CASE {item.num}</span>
                {item.thumb ? (
                    <>
                        <picture>
                            <img src={`${imgDir}/${item.thumb}`} alt={item.thumbAlt} width="1200" height="900" loading="lazy" />
                        </picture>
                        {item.hoverVideo && (
                            <video src={`${imgDir}/${item.hoverVideo}`} width="800" height="600" muted loop playsInline preload="none" aria-hidden="true"></video>
                        )}
                    </>
                ) : (
                    <span>{item.media}</span>
                )}
                
            </div>
            <div className="works_body">
                <div className="works_head">
                    <p className="works_meta">{item.meta}</p>
                    <h3 className="works_ttl heading">{item.title}</h3>
                </div>
                <div>
                    <p className="works_point" dangerouslySetInnerHTML={{__html: item.point}} />
                    {item.note && <p className="works_note">{item.note}</p>}
                </div>
            </div>
        </>
    )

    if (item.link === false) {
        return (
            <li className="works_item fadein">
                <div className="works_link works_link--static">
                    {content}
                </div>
            </li>
        )
    }

    return (
        <li className="works_item fadein">
            <Link to={`/works/${ item.slug }`} className="works_link">
                {content}
            </Link>
        </li>
    )
}

export default WorkCard

