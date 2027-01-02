import Experience from './Experience'

const About = () => (
    <section className="flex flex-col gap-12">
        <p>
            <span className="font-heading text-lg font-semibold">Hello,</span>{' '}
            I’m a developer who loves creating and building things that solve
            problems and make life easier. I enjoy exploring new tech,
            experimenting with projects, and turning ideas into real
            experiences. When I’m not tinkering, you’ll probably find me
            learning something new or diving into a creative hobby.
        </p>
        <Experience />
    </section>
)

export default About
