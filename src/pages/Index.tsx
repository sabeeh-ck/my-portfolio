import { useEffect, useState } from 'react'
import About from '../components/About'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Experience from '../components/Experience'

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
            <main className="flex flex-col md:grid md:grid-cols-3 md:gap-x-16 md:gap-y-12">
                <div className="flex flex-col gap-12">
                    <About />
                    <Experience />
                </div>
                <Projects />
                <div className="flex flex-col gap-12">
                    <Education />
                    <Skills />
                </div>
            </main>
            <Footer
                darkMode={darkMode}
                toggleDarkMode={() => setDarkMode((prev) => !prev)}
            />
        </>
    )
}

export default Index
