const Project = ({ title, summary, link }) => {
    return (<div className="Project">
        <div className="Link">
            <h2 className="title">{title}</h2>
            <a href={link} className="link">Link</a>
        </div>
        <p className="summary">{summary}</p>
    </div>);
}

export default Project;