function Skills() {
    const skills = [
        "Java",
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "MySQL",
        "MongoDB",
        "Git",
        "Machine Learning"
    ];

    return (
        <section id="skills" className="section">
            <h2>Skills</h2>

            <div className="skills">
                {skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                ))}
            </div>
        </section>
    );
}

export default Skills;