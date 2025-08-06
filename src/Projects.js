import Project from "./Project";

const Projects = ({ projects, title }) => {
    return (
        <div className="Projects">
            <h2>{title}</h2>
            {projects.map((project) => {
                { console.log("test") }
                return <Project title={project.title} summary={project.description} link={project.link} />
            })}
        </div>
    );
}

export default Projects;