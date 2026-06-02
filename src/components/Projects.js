function Projects() {
    const projects = [
        {
            title: "Customer Churn Prediction",
            desc: "Predict customer churn using machine learning.",
        },
        {
            title: "Portfolio Website",
            desc: "Modern React portfolio website.",
        },
        {
            title: "Student Management System",
            desc: "Java + MySQL application.",
        },
    ];

    return (
        <section id="projects" className="section">
            <h2>Projects</h2>

            <div className="project-grid">
                {projects.map((p, index) => (
                    <div className="project-card" key={index}>
                        <h3>{p.title}</h3>
                        <p>{p.desc}</p>

                        <button>View Project</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;