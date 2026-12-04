import { useState, useEffect } from 'react'

    const navItems = [
        { id: 'top', label: 'TOP'},
        { id: 'works', label: 'WORK'},
        { id: 'how', label: 'HOW'},
        { id: 'about', label: 'ABOUT'},
        { id: 'site', label: 'THIS SITE'},
    ]

    function HeaderNav({ isOpen, onClose }) {
        return (
            <nav className={isOpen ? 'header_nav en show' : 'header_nav en'} id="nav" aria-label="メインナビゲーション" data-menu>
                <ul>
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} onClick={onClose}>{item.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        )
    }

    function Header({ home = false, started = false }) {
        const [isOpen, setIsOpen] = useState(false)

        useEffect(() => {
            document.body.classList.toggle('noscroll' , isOpen)
            document.querySelector('.content')?.classList.toggle('hidden', isOpen)
        }, [isOpen])

        return (
            <header className={started ? 'header start' : 'header'} data-header>
                {home && (
                    <>
                        <button 
                            type="button" 
                            className="header_menu-btn sp" 
                            aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
                            aria-expanded={isOpen} 
                            aria-controls="nav" 
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span></span>
                            <span></span>
                        </button>
                        <HeaderNav isOpen={isOpen} onClose={() => setIsOpen(false)} />
                    </>
                )}
            </header>
        )
}


export default Header