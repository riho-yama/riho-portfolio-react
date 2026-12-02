const howItems =[
    {
        num: '01',
        title: 'ずれる前に、話す。',
        text: 'デザイナー、ディレクターと齟齬がでないようにコミュニケーションを密にとることと、細やかなやりとりを大切にしていました。',
    },
    {
        num: '02',
        title: '発想を重ねて、研ぎ澄ます。',
        text: 'ご要望を形にするだけでなく、独自のアイデアも積極的に提案・実装。デザイナーとの対話を重ねながら、表現の可能性を広げていきました。',
    },
    {
        num: '03',
        title: '確認を、仕組みにする。',
        text: '公開までの品質を、backlogでスケジューリングとチェックリストを作成し管理していました。',
    },
    
]

function How() {
    return (
        <section className="sec how" id="how">
            <div className="inner">
                <h2 className="sec_ttl fadein"><span className="num">02</span>How I work</h2>
                <ol className="how_list js-active">
                    {howItems.map((item) => (
                        <li className="how_item" key={item.num}>
                            <p className="how_num en" aria-hidden="true"><span>{item.num}</span></p>
                            <div>
                                <h3 className="how_ttl heading"><span>{item.title}</span></h3>
                                <p className="how_txt">{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>

    )
}

export default How