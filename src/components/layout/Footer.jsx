
function FooterBottom() {
    return (
        <div className="footer_bottom en">
            <span>Riho Yamamoto</span>
            <small>© 2026 Riho Yamamoto</small>
        </div>
    )
}

function Footer({ contact = false }) {
    if (contact) {
        return (
            <footer className="footer" id="contact">
                <div className="inner">
                    <h2 className="footer_ttl heading">ご連絡を、<br />お待ちしています。</h2>
                    <ul className="footer_links">
                        <li><a href="mailto:yamamoto1020riho@gmail.com" className="footer_btn">yamamoto1020riho@gmail.com</a></li>
                        <li><a href="https://github.com/riho-yama" className="footer_btn" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a></li>
                    </ul>
                    <FooterBottom />
                </div>
            </footer>
        )
    }
    return (
        <footer className="footer footer--simple">
            <div className="inner">
                <FooterBottom />
            </div>
        </footer>
    )
}


export default Footer