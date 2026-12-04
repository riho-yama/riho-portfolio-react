
    const navItems = [
        { id: 'top', label: 'TOP'},
        { id: 'works', label: 'WORK'},
        { id: 'how', label: 'HOW'},
        { id: 'about', label: 'ABOUT'},
        { id: 'site', label: 'THIS SITE'},
    ]

    function HeaderNav() {
        return (
            <nav className="header_nav en" id="nav" aria-label="メインナビゲーション" data-menu>
                <ul>
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`}>{item.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        )
    }

    function Header({ home = false, started = false }) {
        
        return (
            <header className={started ? 'header start' : 'header'} data-header>
                {home && (
                    <>
                        <button type="button" className="header_menu-btn sp" aria-label="メニューを開く" aria-expanded="false" aria-controls="nav" data-menu-button>
                            <span></span>
                            <span></span>
                        </button>
                        <HeaderNav />
                    </>
                )}
            </header>
        )
}


export default Header