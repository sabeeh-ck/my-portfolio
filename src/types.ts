export type Project = {
    id: number
    title: string
    tagline: string
    description: string
    startDate: string
    endDate?: string
    type: string
    techStack: TechKey[]
    image: string
    liveUrl?: string
    repoUrl?: string
    status: 'done' | 'wip'
    order: number
    oneLine: string
}

export type Experience = {
    org: string
    orgLink: string
    loc: string
    state: string
    jobTitle: string
    sDate: string
    type: 'full' | 'intern' | 'part' | 'self'
    eDate?: string
    ongoing?: boolean
    highlights?: string
}

export type Social = {
    name: string
    url: string
    value: string
}
