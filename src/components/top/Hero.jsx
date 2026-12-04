function Hero({ started = false }) {
    return(
        <section className={started ? 'hero start' : 'hero'} id="top">
            <div className="inner">
                <p className="hero_label en">PORTFOLIO — FRONT-END ENGINEER</p>
                <h1 className="hero_ttl heading">らしさを、<br className="sp" />聞きとって、<br /><span className="hero_ttl-accent">動き</span>にする。</h1>
                <p className="hero_lead">デザイナーの意図や、ブランドとキャラクターのらしさを聞きとり、<br className="pc" />ずれなく<span className="nowrap">形にする</span><span className="nowrap">フロントエンドエンジニアです。</span></p>
                <p className="hero_name">山本 里帆<span className="en">Riho Yamamoto</span></p>
            </div>
        </section>

    )
}

export default Hero