import { Link } from 'react-router-dom'

function CaseHead({ c }) {
    return (
        <div className="case_head">
            <div className="inner">
                <Link to="/#works" className='case_back'>← Works 一覧へ</Link>
                <p className="case_num en"><span>CASE {c.num}</span></p>
                <h1 className="case_ttl heading">
                    <span dangerouslySetInnerHTML={{ __html: c.titleHtml || c.title }} />
                </h1>
                <p className="case_lead">{c.lead}</p>
                <dl className='case_info'>
                    {c.info.map((row) => (
                        <div className='case_info-row' key={row.label}>
                            <dt className='en'>{row.label}</dt>
                            <dd>{row.value}</dd>
                        </div>
                    ))}
                    {c.url && (
                        <div className='case_info-row'>
                            <dt className='en'>Site</dt>
                            <dd>
                                <a href={c.url} className='case_site-link' target="_blank" rel='noopener'>
                                    サイトを見る<span aria-hidden="true"> ↗</span>
                                    <span className="visually_hidden">(新しいタブで開く)</span>
                                </a>
                            </dd>
                        </div>
                    )}
                </dl>
            </div>
        </div>
    )
}

function CaseVisual({ c }) {
    const imgDir = `/assets/img/works/${c.slug}`

    return (
        <div className='case_visual fadein'>
            <div className='case_visual-pc pc'>
                <video src={`${imgDir}/${c.videoPc}`} poster={`${imgDir}/main-pc-poster.jpg`} width="1600" height="800" muted playsInline preload="metadata" aria-label={c.imgAlt}></video>
            </div>
        
            <div className="case_visual-sp sp">
                <video src={`${imgDir}/${c.videoSp}`} poster={`${imgDir}/main-sp-poster.jpg`} width="720" height="1280" muted playsInline preload="metadata" aria-label={c.imgAlt}></video>
            </div>
        </div>
    )
}

function CaseStudy({ c }) {
    return (
        <article className='case start'>
            <CaseHead c={c} />
            <CaseVisual c={c} />
        </article>
    )
}

export default CaseStudy