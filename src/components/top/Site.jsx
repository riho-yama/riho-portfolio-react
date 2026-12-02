
const siteItems = [
    {
        num: '1',
        charge: 'AIと作成',
        before: 'デザインと', 
        after: 'HTML / CSS'
    },
    {
        num: '2',
        charge: '自分で',
        before: '動きを', 
        after: 'CSS/JavaScriptで実装'
    },
    {
        num: '3',
        charge: '自分で',
        before: 'Reactで', 
        after: 'コンポーネント化'
    },
    {
        num: '4',
        charge: '自分で',
        before: 'microCMSで', 
        after: '実績を更新'
    },
    
]

function Site() {
    return (
        <section className="sec site" id="site">
            <div className="inner">
                <h2 className="sec_ttl fadein"><span className="num">04</span>This site</h2>

                <div className="site_txt fadein">
                    <p className="txt">このサイトは、工程を分けて作っています。HTMLとCSSは自分でもレスポンシブまで組める自信があるので、AIに任せました。AIによってできた時間を、動きの全てを手動で記述することと、ReactとCMSの実装に使用しました。</p>
                    <p className="txt">デザイン面で目指したのは、読みやすさと、気軽に声をかけたくなるような、私の人柄が伝わることです。オレンジは周囲から私らしいと言われる色なので、アクセントとして使用しました。見出しや短い文は、1文字だけ次の行に落ちないよう、改行位置まで調整しています。作品はすべてを並べず、見やすい数で言葉と一緒に伝えられるものを選んで載せています。</p>
                    <p className="txt">その過程はすべてGitHubで公開しています。</p>
                </div>

                <ol className="site_steps js-active">
                    {siteItems.map((item) => (
                        <li className="site_step" key={item.num}>
                            <p className="site_step-label en">STEP <span>{item.num}</span> ・ <span>{item.charge}</span></p>
                            <p className="site_step-ttl">{item.before}<br className="sp" />{item.after}</p>
                        </li>
                    ))}
                </ol>

                <p className="site_link fadein"><a href="https://github.com/riho-yama" target="_blank" rel="noopener">GitHubを見る <span className="git_arrow" aria-hidden="true"><span className="git_arrow-inner">↗</span></span></a></p>
            </div>
        </section>
    )
}

export default Site