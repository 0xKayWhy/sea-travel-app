"use client";

import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Luxe<span className={styles.logoHighlight}>SEA</span>
                </Link>

                <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
                    <span className={`${styles.bar} ${isOpen ? styles.active : ''}`}></span>
                    <span className={`${styles.bar} ${isOpen ? styles.active : ''}`}></span>
                    <span className={`${styles.bar} ${isOpen ? styles.active : ''}`}></span>
                </button>

                <ul className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
                    <li><Link href="#services" onClick={() => setIsOpen(false)}>Services</Link></li>
                    <li><Link href="#transportation" onClick={() => setIsOpen(false)}>Bus Services</Link></li>
                    <li><Link href="#destinations" onClick={() => setIsOpen(false)}>Destinations</Link></li>
                    <li><Link href="#contact" className="btn btn-primary" onClick={() => setIsOpen(false)}>Book Now</Link></li>
                </ul>
            </div>
        </nav>
    );
}
