import "./Projects.css";

function Projects() {
  const projects = [
    {
      id: 1,
      image: "/codingproject.jpg",
      alt: "Coding Project",
      title: "Online Coding Practice Platform",
      description:
        "A web application where students can practice programming problems, write code online, run or submit it, and track their performance.",
      tech: ["React", "API"]
    },
    {
      id: 2,
      image: "/studentproject.jpg.jpeg",
      alt: "Student Management Project",
      title: "Student Management System",
      description:
        "A web application for managing student information and academic records.",
      tech: ["React", "API"]
    },
    {
      id: 3,
      image: "/AI project.jpeg",
      alt: "AI Resume Analyzer Project",
      title: "AI Resume Analyzer",
      description:
        "An AI-powered tool for analyzing and providing feedback on resumes.",
      tech: ["React", "API"]
    }
  ];

  return (
    <section id="projects" className="project-section">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <img
              src={project.image}
              alt={project.alt}
              className="project-image"
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tag">
              {project.tech.map((item, index) => (
                <span className="tag" key={index}>
                  {item}
                </span>
              ))}
            </div>

            <div className="project-buttons">
              <a href="#" className="btn btn-primary">
                Live Demo
              </a>

              <a href="#" className="btn project-github">
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;