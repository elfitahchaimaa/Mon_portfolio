import React from 'react';
import '../styles/About.css';
// import profileImage from '../assets/profile-pic.jpg'; // Uncomment this after adding your photo!
const profileImage = "https://ui-avatars.com/api/?name=Chaimaa+Elfitah&background=D69E2E&color=fff&size=256"; // Temporary placeholder

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content-wrapper">
                    <div className="about-image">
                        <img src={profileImage} alt="Chaimaa Elfitah" />
                    </div>
                    <div className="about-text">
                        <p>
                            Hi there! I'm <strong>Chaimaa Elfitah</strong>, a passionate <strong>25-year-old</strong> Full Stack Developer based in <strong>Morocco</strong>.
                        </p>
                        <p>
                            I specialize in building robust web applications using <strong>HTML, SQL, PHP (Laravel)</strong>, and <strong>React JS</strong>.
                            My journey is driven by a love for clean code and solving real-world problems.
                        </p>
                        <p>
                            Whether it's designing a responsive frontend or architecting a complex database with SQL, I enjoy every part of the development process.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
