import React from 'react';
import '../styles/Projects.css';

const projectsData = [
    {
        title: "Digital Library App",
        description: "A full-stack application for managing a digital library. Users can browse books, manage a shopping cart, and borrow books.",
        tags: ["React", "Redux", "Laravel", "MySQL", "PHP"],
        link: "https://github.com/elfitahchaimaa",
        github: "https://github.com/elfitahchaimaa"
    },
    {
        title: "E-Commerce Dashboard",
        description: "An admin dashboard for managing products, orders, and users. Includes graphical reports and CRUD operations.",
        tags: ["React", "Chart.js", "PHP", "SQL"],
        link: "https://github.com/elfitahchaimaa",
        github: "https://github.com/elfitahchaimaa"
    },
    {
        title: "Complaint Management System",
        description: "A system for users to submit complaints and for admins to track and resolve them. Built with Laravel MVC.",
        tags: ["Laravel", "Blade", "HTML", "SQL", "PHP"],
        link: "https://github.com/elfitahchaimaa",
        github: "https://github.com/elfitahchaimaa"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <div key={index} className="project-card">
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.github} className="btn-link">GitHub</a>
                                    <a href={project.link} className="btn-link">Live Demo</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
