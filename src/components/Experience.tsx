import { experiences } from '../data/experiences'

const Experience = () => (
    <section className="flex flex-col gap-6">
        <h2>Experience</h2>
        <div className="flex flex-col gap-6">
            {experiences.map((exp) => (
                <p key={exp.org}>
                    I
                    {exp.ongoing
                        ? "'m currently"
                        : exp.type === 'intern'
                          ? ' was'
                          : ' worked as'}{' '}
                    {'aeiou'.includes(exp.jobTitle[0]?.toLowerCase() ?? '')
                        ? 'an '
                        : 'a '}
                    {exp.jobTitle} at{' '}
                    <span className="font-bold underline">
                        {exp.org}, {exp.loc}
                    </span>
                    {exp.highlights && ` where ${exp.highlights}`}.
                </p>
            ))}
        </div>
    </section>
)

export default Experience
