function Hero() {
    return (
        <section className="hero">
            <img
                src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
                alt="profile"
                className="profile-img"
            />

            <h1>
                Hi, I'm <span>Sundeepthi</span>
            </h1>

            <p>
                Full Stack Developer | Java Programmer |
                Machine Learning Enthusiast
            </p>

            <div className="hero-buttons">
                <a href="/resume.pdf" className="btn">
                    Resume
                </a>

                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn secondary"
                >
                    GitHub
                </a>

                <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn secondary"
                >
                    LinkedIn
                </a>
            </div>
        </section>
    );
}

export default Hero;