import { projects } from '../data/projects'

const Projects = () => (
    <section id="projects" className="flex flex-col gap-6">
        <h2>Projects</h2>
        <div className="flex flex-col gap-4">
            {projects
                .sort((a, b) => a.order - b.order)
                .map((project) => (
                    <p key={project.title}>
                        I{project.status === 'wip' ? "'m building " : ' built '}
                        <span className="font-bold underline">
                            {project.title}
                        </span>
                        ,{' '}
                        <span className="lowercase">{project.description}</span>
                    </p>
                ))}
        </div>
    </section>
)

export default Projects
