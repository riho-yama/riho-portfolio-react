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

function CaseBody ({ c }) {
    return (
        <div className='case_body inner'>
            <nav className='case_toc fadein' aria-label="このページの目次">
                <p className='case_toc-label en'>CONTENTS</p>
                <ol>
                    {c.points.map((p) => (
                        <li key={p.id}>
                            <a href={`#${p.id}`}>{p.toc}</a>
                        </li>
                    ))}
                    <li><a href="#result">結果</a></li>
                </ol>
            </nav>
        
            <div className='case_main'>
                {c.points.map((p, i) => {
                    const num = String(i + 1).padStart(2, '0')

                    return (
                        <section className="case_point fadein" id={p.id} key={p.id}>
                            <p className='case_point-num en' aria-hidden="true">{num}</p>
                            <h2 className='case_point-ttl heading' dangerouslySetInnerHTML={{ __html: p.title}} />
                            <div className='case_point-body' dangerouslySetInnerHTML={{ __html: p.body}} />
                        </section>
                    )
                })}
                <section className='case_result fadein' id="result">
                    <h2 className='case_result-ttl'>結果</h2>
                    <div dangerouslySetInnerHTML={{ __html: c.result }} />
                </section>
            </div>

        </div>
    )
}

function CaseNext({ c }) {
    return (
        <div className='case_next'>
            <div className='inner'>
                <Link to="/#works" className='case_next-back'>← Works 一覧へ</Link>
                <Link to={`/works/${c.next.slug}`} className='case_next-link'>
                    <span className='en'>NEXT</span><span>{c.next.title} <span aria-hidden="true">→</span></span>
                </Link>
            </div>
        </div>
    )
}

function CaseStudy({ c,started = false }) {
    return (
        <article className={started ? 'case start' : 'case'}>
            <CaseHead c={c} />
            <CaseVisual c={c} />
            <CaseBody c={c} />
            <CaseNext c={c} />
        </article>
    )
}

export default CaseStudy