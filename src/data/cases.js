export const caseStudies = [
    {
        num: '01',
        slug: 'yamaasobu',
        url: 'https://www.goldwin.co.jp/store/contents/yamaasobu/',
        title: '山遊部',
        lead: '山で遊ぶ人が欲しいものを見つけられるカタログであり、山の知識も得られるGoldwinのコンテンツサイトです。',
        info: [
            { label: 'Client', value: 'Goldwin' },
            { label: 'Role', value: 'コーディング ／ アニメーション ／ 公開' },
            { label: 'Team', value: 'ディレクター1名 ／ デザイナー1名 ／ エンジニア1名（私）' },
            { label: 'Tech', value: 'HTML ／ Sass ／ JavaScript ／ GSAP ／ Swiper ／ WeatherAPI.com' },
            { label: 'Recognition', value: 'SANKOU! 掲載' }
        ],
        media: '［動画］マップと天気の表示',
        imgPc: 'main-pc.jpg',
        videoPc: 'main-pc.mp4',
        videoSp: 'main-sp.mp4',
        imgAlt: 'Goldwin「山遊部」のトップページ',
        mediaSp: '［動画］スマホで見たときの<br>マップと天気の表示',
        points: [
            {
                id: 'point1',
                toc: '01 マップの見せ方',
                title: 'マップのポイントを、<br class="sp">どう伝えるか。',
                body: `
                    <p class="txt">最初は山のイラストを画面からはみ出すほど大きく表示し、横にスライドして見る形でした。しかし横スライドは、気づかない人や、わざわざ動かさない人もいます。そのためディレクターから作り変えの提案があり、チームで見せ方を検討しました。</p>
                    <p class="txt">私からは、マップ上の各ポイントに見出しを常にアニメーションで表示しておく動きを提案。スマートフォンでは、地図上の数字とイラストだけでは、そこに何があるのか伝わりきらないと考えたからです。デザイナーからはポイントを下にスライダーで並べる案が出て、イラスト全体を見せたまま両方を実装しました。</p>
                    <figure class="case_figure case_figure--tall">
                        <video src="/assets/img/works/yamaasobu/map.mp4" poster="/assets/img/works/yamaasobu/map-poster.jpg" width="600" height="900" muted loop playsinline preload="metadata" aria-label="マップのポイントに見出しが表示され、下のスライダーと連動する動き" data-case-video></video>
                        <figcaption>スマホで見たマップ。ポイントの見出しと、<span class="nowrap">下のスライダー。</span></figcaption>
                    </figure>`
            },
            {
                id: 'point2',
                toc: '02 天気の提案',
                title: '天気と気温で、<br class="sp">山への想像をふくらませる。',
                body: `
                    <p class="txt">山に登る人にとっては、装備と同じかそれ以上に、天気が大事です。カタログを見ながら山での1日を想像できるサイトにしたくて、デザイナー・ディレクターと「山に興味がある人が見て楽しいのは何か」を話していたときに、私からその日の天気を表示することを提案しました。</p>
                    <p class="txt">その後、天気APIの無料プランで実現できるかを自分で調べたうえで、ディレクターからクライアントに提案してもらい、実現しました。マップ上の6エリア（東京・北海道・長野・山形・愛媛・熊本）の天気と気温を、ページを開いた時点の情報で表示しています。</p>
                    <figure class="case_figure case_figure--wide">
                        <video src="/assets/img/works/yamaasobu/weather.mp4" poster="/assets/img/works/yamaasobu/weather-poster.jpg" width="1000" height="562" muted loop playsinline preload="metadata" aria-label="各エリアの天気と気温が横に流れて表示される様子" data-case-video></video>
                        <figcaption>エリアごとの天気と気温が、横に流れて表示される。</figcaption>
                    </figure>`
            },
            {
                id: 'point3',
                toc: '03 天気表示の仕組み',
                title: '天気を、正しく、<br class="sp">止まらず、軽く表示する。',
                body: `
                    <p class="txt">外部のAPIを使う以上、次の4つが懸念点でした。</p>
                    <ul class="case_list">
                        <li>天気の文字は「小雨」「Light rain」のように細かく分かれ、言語の設定でも変わる。文字で判定すると、アイコンがずれる</li>
                        <li>6都市を順番に取得すると遅く、1都市の失敗で全体が止まる</li>
                        <li>表示のたびにAPIを呼ぶと、アクセスが増えたときに無料プランの上限に達する</li>
                        <li>外部のデータをそのままHTMLとして入れると、安全面のリスクがある</li>
                    </ul>
                    <p class="txt">そこで、次の仕組みで実装しています。</p>
                    <dl class="case_defs">
                        <div><dt>天気の番号で判定する</dt><dd>文字ではなく、天気ごとの番号（condition.code）で晴れ・雨・雪・曇りに振り分ける。小雨やにわか雨も、正しく雨のアイコンになる。</dd></div>
                        <div><dt>6都市を同時に取得する</dt><dd>Promise.allではなくPromise.allSettledを選び、失敗した都市だけ空欄にして、ほかは表示する。</dd></div>
                        <div><dt>ブラウザに30分保存する</dt><dd>取得結果をlocalStorageに保存し、その間はAPIを呼ばない。保存するのは全都市が取れたときだけ。保存が使えない環境でも、APIから取得して必ず表示する。</dd></div>
                        <div><dt>安全な形で表示する</dt><dd>innerHTMLを使わず、要素を組み立ててtextContentで入れる。</dd></div>
                    </dl>
                    <p class="txt">都市の情報は1つのリストにまとめているので、都市を増やすときは1行足すだけで済みます。</p>`
            }
        ],
        result: `
            <p class="txt">1日のアクセス数が多く、サイトからのオンライン購入も多く確認できたと、クライアントから共有いただきました。</p>`,
        next: { slug: 'marutatsu', title: 'Hello Novelty!' }
    },
    {
        num: '02',
        slug: 'marutatsu',
        url: 'https://marutatsu.co.jp/hello/',
        title: 'Hello Novelty!',
        lead: '企業向けノベルティを手がける丸辰の、HP・採用サイト・特設サイトの全面リニューアル。私は特設サイト（トップ、記事、商品、ブランドなど7種類のページ）を担当し、日常的に増減する記事・商品・自社ブランドを、普段WordPressを使わない担当者が自分たちで更新できる形にしました。',
        info: [
            { label: 'Client', value: '丸辰' },
            { label: 'Role', value: '特設サイトの静的コーディング（約8割） ／ WordPress構築 ／ 管理画面の入力設計と仕様書（主導し、上司のフィードバックで修正） ／ データ移行 ／ 開発環境への自動反映' },
            { label: 'Team', value: 'ディレクター1名 ／ デザイナー1名 ／ エンジニア2名（上司と私）' },
            { label: 'Period', value: '約3ヶ月' },
            { label: 'Tech', value: 'WordPress ／ PHP ／ カスタム投稿 ／ ACF Pro ／ ssh ／ WP-CLI ／ GitHub Actions' }
        ],
        media: '［画像］公開ページ',
        imgPc: 'main-pc.jpg',
        videoPc: 'main-pc.mp4',
        videoSp: 'main-sp.mp4',
        imgAlt: '丸辰の特設サイト「Hello Novelty!」のトップページ',
        mediaSp: '［画像］公開ページ（スマホ）',
        points: [
            {
                id: 'point1',
                toc: '01 壊せない管理画面',
                title: '入力する人が、<br class="sp">デザインを壊せない管理画面。',
                body: `
                        <p class="txt">中身（文章・画像・商品の追加と削除）は、すべて自由に更新できる。見た目と配置（レイアウト、文字数の目安、画像の比率）は、テンプレート側で固定する。この線引きで、カスタム投稿とACF Proの管理画面を設計しました。</p>
                        <ul class="case_list">
                            <li>入力欄を、見た目ではなく意味ごとに分けた（タイトル、画像、説明文など）。レイアウトはテンプレート側が決めるので、何を入力してもデザインは崩れない</li>
                            <li>自由入力の欄もEnterで改行できるようにし、HTMLを書く場面をなくした</li>
                            <li>各入力欄に、文字数の目安や画像の幅を書いた。説明書を開かなくても、普段のWordPressの感覚で迷わず入力できる</li>
                            <li>入力されていない項目は、要素ごと表示しない。空の枠や余白だけが残ることがない</li>
                        </ul>
                        <p class="txt">そのうえで、更新できる全ページの内容を網羅した、クライアント向けの仕様書も用意しました。</p>`
            },
            {
                id: 'point2',
                toc: '02 データ移行',
                title: '本番に直接手を入れずに、<br class="sp">サイトを引っ越す。',
                body: `
                        <p class="txt">既存サイトはデータ容量が大きく、WordPressの移行プラグインが使えませんでした。そこで、sshでサーバーに接続し、コマンドで移行する手順を組みました。</p>
                        <ul class="case_list">
                            <li>現在の本番サイト → ローカル環境 → 開発環境 → 新しい本番サイトの順に、段階を踏んで移行</li>
                            <li>データベースはWP-CLI・mysqldumpで、画像などのファイルはscp・rsyncで移した</li>
                            <li>環境ごとに変わるURLは、wp search-replaceでまとめて置き換えた</li>
                        </ul>
                        <p class="txt">本番サイトには直接手を入れず、各段階で上司の確認を受けてから次へ進めました。</p>`
            },
            {
                id: 'point3',
                toc: '03 自動反映',
                title: '反映の手間とミスを、<br class="sp">仕組みで減らす。',
                body: `
                        <p class="txt">開発はGitHubで、パーツ単位にブランチを切って進めました。ただ、修正のたびに手作業で開発環境へアップロードすると、手間がかかるうえ、上げ忘れや上書きのミスが起きます。</p>
                        <p class="txt">そこでGitHub Actionsを自分で調べて導入し、developブランチにマージすると、エックスサーバーの開発環境へ自動で反映される仕組みをつくりました。</p>`
            }
        ],
        result: `
                <p class="txt">本番のデータを損なわずに移行し、問題なく公開できました。公開後も、クライアントの担当者が自分たちで記事や商品の更新を続けています。</p>`,
        next: { slug: 'noraneko', title: 'ノラネコぐんだん コラボ' }
    },
    {
        num: '03',
        slug: 'noraneko',
        url: 'https://www.dot-st.com/studioclip/cp/sc2025noranekogundan',
        title: 'ノラネコぐんだん studioclipコラボ',
        titleHtml: 'ノラネコぐんだん<br class="sp"> studioclipコラボ',
        lead: '絵本「ノラネコぐんだん」とstudio CLIPのコラボ商品の特設サイト。ファンが見て楽しめるように、キャラクターが本当にしそうな動きを探して実装しました。',
        info: [
            { label: 'Client', value: 'アダストリア ／ studio CLIP' },
            { label: 'Role', value: '実装全般（デザインをもとに、着手から公開まで） ／ アニメーション設計' },
            { label: 'Team', value: 'ディレクター1名 ／ デザイナー1名 ／ エンジニア1名（私）' },
            { label: 'Tech', value: 'HTML ／ Sass ／ GSAP（Web版） ／ CSSアニメーション（アプリ版）' },
            { label: 'Recognition', value: 'SANKOU! 掲載' }
        ],
        media: '［動画］サイト全体を通したスクロールの様子',
        imgPc: 'main-pc.jpg',
        videoPc: 'main-pc.mp4',
        videoSp: 'main-sp.mp4',
        imgAlt: 'studio CLIP × ノラネコぐんだん コラボサイトのトップページ',
        mediaSp: '［動画］スマホで見たときの<br>スクロールの様子',
        points: [
            {
                id: 'point1',
                toc: '01 顔が見える1秒',
                title: '動きより先に、<br class="sp">「顔が見える1秒」をつくる。',
                body: `
                    <p class="txt">ファンにとって何より大事なのは、動きよりも「彼らの顔を見られること」だと考えました。そこでどの動きも、顔が1秒以上はっきり見えるタイミングを必ず作っています。</p>
                    <p class="txt">原作の絵本を何冊か読み、泥棒をする話が多いことから、みんなであやしく覗き込む動きを中心に、そこに不器用さが出るアニメーションを作成しました。</p>
                    <ul class="case_gifs">
                        <li><video src="/assets/img/works/noraneko/motion-1.mp4" poster="/assets/img/works/noraneko/motion-1-poster.jpg" width="600" height="600" muted loop playsinline preload="metadata" aria-label="画面の端から、ネコたちが順番に顔を出す動き" data-case-video></video></li>
                        <li><video src="/assets/img/works/noraneko/motion-2.mp4" poster="/assets/img/works/noraneko/motion-2-poster.jpg" width="600" height="600" muted loop playsinline preload="metadata" aria-label="ボタンの裏から、ネコが顔を覗かせる動き" data-case-video></video></li>
                        <li><video src="/assets/img/works/noraneko/motion-3.mp4" poster="/assets/img/works/noraneko/motion-3-poster.jpg" width="600" height="600" muted loop playsinline preload="metadata" aria-label="写真の角から、ネコが手を振って現れる動き" data-case-video></video></li>
                    </ul>`
            },
            {
                id: 'point2',
                toc: '02 Webとアプリ',
                title: '同じ表現を、Webとアプリで<br class="sp">別の方法で実装する。',
                body: `
                    <p class="txt">このサイトにはアプリ版があり、アプリではJavaScriptを読み込めませんでした。当初想定されていたモーダルについて、私からデザイナーに制約を説明し、アプリ版はJSの機能がいらないデザインにしてもらいました。同じブランドの案件が来た際は同様のことが起こるのでマニュアル化しました。</p>
                    <p class="txt">見え隠れは、Web版ではスクロールに合わせて動かすためGSAPで実装。アプリ版ではCSSアニメーションに書き直し、スクロールに連動できない分は動きの種類を増やして補っています。</p>
                    <ul class="case_cards">
                        <li class="case_card">
                            <p class="case_card-label en">WEB</p>
                            <p class="case_card-ttl en">GSAP</p>
                            <p class="case_card-txt">スクロール量に合わせて、ネコが顔を出す</p>
                        </li>
                        <li class="case_card">
                            <p class="case_card-label en">APP</p>
                            <p class="case_card-ttl en">CSS keyframes</p>
                            <p class="case_card-txt">時間で動く6パターン。秒単位で顔が見える時間を確保</p>
                        </li>
                    </ul>`
            }
        ],
        result: `
            <ul class="case_stats">
                <li>
                    <p class="case_stats-num en">1,214<span>万回</span></p>
                    <p class="case_stats-label">サイト公開を告知した公式Xの投稿の表示数</p>
                </li>
                <li>
                    <p class="case_stats-num en">9,031<span>件</span></p>
                    <p class="case_stats-label">同じ投稿のいいね数（2026年11月時点）</p>
                </li>
            </ul>
            <p class="txt">引用投稿では、商品だけでなく「サイト自体がかわいい」「手の込んだページ」という声が多く届きました。クライアントからもキャラクターの動きを高く評価いただき、次のキャラクター案件もディレクターから指名をいただきました。</p>`,
        next: { slug: 'yamaasobu', title: '山遊部' }
    }

]