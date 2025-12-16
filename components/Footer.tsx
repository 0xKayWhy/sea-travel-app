import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.footerBrand}>
                    <h3>LuxeSEA</h3>
                    <p>Premium travel experiences across Southeast Asia.</p>
                </div>
                <div className={styles.footerLinks}>
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#transportation">Bus Tickets</a></li>
                        <li><a href="#destinations">Destinations</a></li>
                    </ul>
                </div>
                <div className={styles.footerContact}>
                    <h4>Contact Us</h4>
                    <p>Email: hello@luxesea.com</p>
                    <p>Phone: +60 3-1234 5678</p>
                    <p>Kuala Lumpur, Malaysia</p>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} Luxe SEA Travel. All rights reserved.</p>
            </div>
        </footer>
    );
}
