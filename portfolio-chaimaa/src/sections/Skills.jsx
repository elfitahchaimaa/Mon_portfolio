import React from 'react';
import '../styles/Skills.css';

const skillsData = [
    {
        category: "Frontend Development",
        items: ["React.js", "Redux", "JavaScript (ES6+)", "Context API", "HTML5 & CSS3", "Responsive Design", "Tailwind CSS / Bootstrap"]
    },
    {
        category: "Backend Development",
        items: ["Laravel", "PHP", "Eloquent ORM", "RESTful APIs", "MySQL", "MVC Architecture", "Authentication (Breeze)"]
    },
    {
        category: "Tools & Others",
        items: ["Git & GitHub", "VS Code", "Postman", "Composer", "npm/Yarn", "Vite"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">My Skills</h2>
                <div className="skills-grid">
                    {skillsData.map((category, index) => (
                        <div key={index} className="skill-card">
                            <h3 className="skill-category">{category.category}</h3>
                            <ul className="skill-list">
                                {category.items.map((skill, idx) => (
                                    <li key={idx} className="skill-item">{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
