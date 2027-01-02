import { useEffect, useState } from 'react'
import About from '../components/About'
import Footer from '../components/Footer'
import Header from '../components/Header'
import ProjectSection from '../components/ProjectSection'
import Skills from '../components/Skills'

const Index = () => {
    const [darkMode, setDarkMode] = useState(true)

    useEffect(() => {
        darkMode
            ? document.body.classList.add('dark')
            : document.body.classList.remove('dark')
    }, [darkMode])

    return (
        <>
            <Header />
            <main className="flex flex-1 flex-col md:grid md:grid-cols-3 md:gap-16">
                <About />
                <ProjectSection />
                <Skills />
            </main>
            <Footer
                darkMode={darkMode}
                toggleDarkMode={() => setDarkMode((prev) => !prev)}
            />
        </>
    )
}

export default Index
