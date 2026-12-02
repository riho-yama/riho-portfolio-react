const hobbies = ['山登り','映画・アニメ','珈琲','食']

function About() {
    return (
        <section className="sec about" id="about">
            <div className="inner">
                <h2 className="sec_ttl fadein"><span className="num">03</span>About</h2>

                <div className="about_wrap js-active">
                    <div className="about_photo">
                        <img src="/assets/img/common/profile.jpg" alt="富士山を背に、ススキの中に立つ山本里帆" width="720" height="1280" loading="lazy" />
                    </div>

                    <div className="about_body">
                        <h3 className="about_ttl heading">「自分の手で、つくりたい。」<br />営業から、制作へ。</h3>
                        <p className="about_txt">
                            <strong>新卒営業時代</strong><br />
                            新卒で建築業界に特化した人材派遣会社に入り、営業と派遣スタッフのフォローを担当しました。他の営業との差別化を図り、商談をスムーズにするためにも、訪問のたびに、企業ごとの情報や過去の契約をまとめた資料を自分で作って持っていきました。また、要望があれば、忙しくてもその場で返事をすることを大切にしていました。そうして信頼を積み重ね、新卒の営業成績で1位になりました。</p>
                        <p className="about_txt">
                            <strong>WEB制作学習時代</strong><br />
                            自分で手を動かして作りたいという思いが強くなり、Web制作の学校へ入学しました。<br className="sp" />学習期間中、クラフトジンの蒸留所で販売と系列店でバリスタを兼ねて就業。ジンの知識を入れて勧め方を工夫し、1日の平均売り上げの4倍となる過去最高の売り上げを出しました。</p>
                        <p className="about_txt">
                            <strong>現職</strong><br />
                            制作会社ではWordPressの更新から始め、自分で学習を進めていき、2年目からLPを担当しています。提案力やコミュニケーション力について、ディレクターから「いい意味でエンジニアらしくない」と評価をいただきました。これからは、より一層営業で培った聞く力でお客さまの要望を受け止めて、実装の提案ができるエンジニアを目指しています。
                            </p>

                        <div className="hobby fadein">
                            <div className="hobby_head">
                                <h4 className="hobby_ttl">趣味</h4>
                                <ul className="hobby_tags">
                                    {hobbies.map((hobby) => (
                                        <li key={hobby}>{hobby}</li>
                                    ))}
                                    
                                </ul>
                            </div>
                            <p className="txt">ここ数年は山登りに夢中です。辛くても歩き続ければ頂上に着くところと、楽をしては見られない景色を見た時の達成感が好きです。映画やアニメは、好きになると細かいところまで何度も見返します。珈琲は毎日豆から挽いて飲むのが習慣です。年に1〜2回は京都へ行き、観光地は巡らずに順番まで念入りに組んで飲食店巡りをします。</p>
                        </div>

                        <dl className="career fadein">
                            <div className="career_item">
                                <dt className="en">2022.11 — 現在</dt>
                                <dd>rhino inc.｜LP制作 ／ WordPress構築 ／ Shopify ／ React</dd>
                            </div>
                            <div className="career_item">
                                <dt className="en">2022.04 — 2022.10</dt>
                                <dd><span className="nowrap">デジタルハリウッドでWeb制作を学ぶ ／</span> <span className="nowrap">エシカルスピリッツでジン販売・バリスタ</span></dd>
                            </div>
                            <div className="career_item">
                                <dt className="en">2021.04 — 2022.02</dt>
                                <dd>コプロ・エンジニアード｜派遣営業・派遣管理</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default About