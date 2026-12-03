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

function CaseStudy({ c }) {
    return (
        <article className='case start'>
            <CaseHead c={c} />
            {}
        </article>
    )
}

export default CaseStudy