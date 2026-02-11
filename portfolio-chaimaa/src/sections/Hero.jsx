import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="greeting">Hello, I'm</span>
                    <h1 className="hero-name">Chaimaa Elfitah<span className="dot">.</span></h1>
                    <h2 className="hero-title">Full Stack Developer <br /> (React & Laravel)</h2>
                    <p className="hero-description">
                        based in Morocco. I build accessible, pixel-perfect, secure, and performant web applications.
                    </p>
                    <div className="hero-buttons">
                        <a href="#projects" className="btn">View My Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="blob"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
