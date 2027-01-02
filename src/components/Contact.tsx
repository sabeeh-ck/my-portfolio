import { Fragment } from 'react'
import type { Social } from '../types'

export default function Contact() {
    const socials: Social[] = [
        {
            name: 'GitHub',
            url: 'https://github.com/sabeeh-ck',
            value: '@sabeeh-ck',
        },
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/sabeeh-ck/',
            value: '@sabeeh-ck',
        },
        {
            name: 'Resume',
            url: '',
            value: 'Download Resume',
        },
    ]

    return (
        <section className="flex items-center gap-4">
            {socials.map((social, i) => (
                <Fragment key={social.name}>
                    <p>{social.name}</p>
                    {i < socials.length - 1 && <p>•</p>}
                </Fragment>
            ))}
        </section>
    )
}
