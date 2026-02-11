import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-logo">
                    Chaimaa<span className="dot">.</span>
                </div>
                <div className="footer-links">
                    <a href="https://github.com/elfitahchaimaa" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="mailto:elfitahchaimaa@gmail.com">Email</a>
                </div>
                <p className="copyright">
                    &copy; {new Date().getFullYear()} Chaimaa Elfitah. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
