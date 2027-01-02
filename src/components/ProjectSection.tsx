import { projects } from '../data/projects'

const ProjectSection = () => (
    <section id="projects" className="flex scroll-mt-20 flex-col">
        <h2 className="mb-4">Projects</h2>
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

export default ProjectSection
