function WorkCard ({ item }) {
    const imgDir = `/assets/img/works/${item.slug}`


    return (
        <li className="works_item fadein">
            <a href={`/works/${ item.slug }`} className="works_link">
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
                    </div>
                </div>
            </a>
        </li>
    )
}

export default WorkCard

