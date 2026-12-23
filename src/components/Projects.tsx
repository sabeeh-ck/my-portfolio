import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProjectList from "./ProjectList";

interface ProjectsProps {}

gsap.registerPlugin(ScrollTrigger);

const Projects = ({}: ProjectsProps) => {
    const projectRef = useRef<HTMLDivElement>(null);

    // 🌟 THE FIX: Track responsive runway height in React state to match the GSAP timeline perfectly
    const [runwayHeight, setRunwayHeight] = useState<number>(
        projects.length * 450,
    );

    // Measure dynamic runway height on mount/resize
    useEffect(() => {
        const calculateHeight = () => {
            const perCard = window.innerWidth >= 1024 ? 450 : 350;
            const mobileOutroBuffer =
                window.innerWidth < 1024 ? perCard * 1.5 : 0;
            setRunwayHeight(projects.length * perCard + mobileOutroBuffer);
        };

        calculateHeight();
        window.addEventListener("resize", calculateHeight);
        return () => window.removeEventListener("resize", calculateHeight);
    }, []);

    useGSAP(
        () => {
            // 🌟 THE FIX: Using scoped selection instead of document.getElementById
            const previewWindow =
                projectRef.current?.querySelector("#project-preview");
            const listTrack = projectRef.current?.querySelector(
                "#project-list-track",
            );
            const listWindow = projectRef.current?.querySelector(
                "#project-list-window",
            );
            const titleWrappers = gsap.utils.toArray(
                ".project-list-wrapper",
            ) as HTMLElement[];

            if (
                !previewWindow ||
                !projectRef.current ||
                titleWrappers.length === 0 ||
                !listTrack
            )
                return;

            const slides = Array.from(previewWindow.children) as HTMLElement[];
            const totalSlides = slides.length;
            if (totalSlides <= 1) return;

            const timePerSlide = 1;
            const scrollDepthPerCard = window.innerWidth >= 1024 ? 450 : 350;
            const dynamicHeight = totalSlides * scrollDepthPerCard;

            const mm = gsap.matchMedia();

            // 💻 DESKTOP LAYOUT (min-width: 1024px)
            mm.add("(min-width: 1024px)", () => {
                gsap.set(slides, { opacity: 0, pointerEvents: "none" });
                gsap.set(titleWrappers, { x: 0, fontWeight: "300" });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: projectRef.current,
                        start: "96 center",
                        end: () => `+=${dynamicHeight}`,
                        scrub: true,
                        invalidateOnRefresh: true,
                        markers: true,
                    },
                });

                const windowCenter =
                    (listWindow as HTMLElement).offsetHeight / 2;
                gsap.set(listTrack, {
                    y: () =>
                        windowCenter -
                        titleWrappers[0].offsetTop -
                        titleWrappers[0].offsetHeight / 2,
                });
                gsap.set(slides[0], { opacity: 1, pointerEvents: "auto" });
                gsap.set(titleWrappers[0], { x: 50, fontWeight: "900" });

                slides.forEach((slide, index) => {
                    const slideCenterTime = index * timePerSlide + 0.5;
                    const transitionDuration = 0.5;

                    tl.to(
                        slide,
                        {
                            opacity: 1,
                            pointerEvents: "auto",
                            duration: transitionDuration,
                        },
                        slideCenterTime - transitionDuration,
                    );

                    tl.to(
                        titleWrappers[index],
                        {
                            x: 50,
                            fontWeight: "900",
                            duration: transitionDuration,
                        },
                        slideCenterTime - transitionDuration,
                    );

                    tl.to(
                        listTrack,
                        {
                            y: () =>
                                windowCenter -
                                titleWrappers[index].offsetTop -
                                titleWrappers[index].offsetHeight / 2,
                            ease: "none",
                            duration: transitionDuration,
                        },
                        slideCenterTime - transitionDuration,
                    );

                    if (index < totalSlides - 1) {
                        tl.to(
                            slide,
                            {
                                opacity: 0,
                                pointerEvents: "none",
                                duration: transitionDuration,
                            },
                            slideCenterTime + (1 - transitionDuration),
                        );

                        tl.to(
                            titleWrappers[index],
                            {
                                x: 0,
                                fontWeight: "300",
                                duration: transitionDuration,
                            },
                            slideCenterTime + (1 - transitionDuration),
                        );
                    }
                });
            });

            // 📱 MOBILE LAYOUT (max-width: 1023px)
            mm.add("(max-width: 1023px)", () => {
                gsap.set(slides, { opacity: 0, pointerEvents: "none" });

                titleWrappers.forEach((title, i) => {
                    gsap.set(title, {
                        x: -50,
                        fontWeight: "300",
                        opacity: i === 0 ? 0 : 0.5,
                    });
                });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: projectRef.current,
                        start: "96 center",
                        end: () =>
                            `+=${dynamicHeight + scrollDepthPerCard * 1.5}`,
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });

                const mobileFocusLine =
                    (listWindow as HTMLElement).offsetHeight * 0.75;

                gsap.set(listTrack, {
                    y: () =>
                        mobileFocusLine -
                        titleWrappers[0].offsetTop -
                        titleWrappers[0].offsetHeight / 2,
                });

                // INTRO ANIMATION
                tl.to(
                    slides[0],
                    {
                        opacity: 1,
                        pointerEvents: "auto",
                        duration: 0.5,
                        ease: "none",
                    },
                    0,
                );

                tl.to(
                    titleWrappers[0],
                    {
                        x: 0,
                        opacity: 1,
                        fontWeight: "900",
                        duration: 0.5,
                        ease: "none",
                    },
                    0,
                );

                // MAIN LOOP
                slides.forEach((slide, index) => {
                    const slideCenterTime = index * timePerSlide + 0.5;
                    const transitionDuration = 0.5;

                    if (index > 0) {
                        tl.to(
                            slide,
                            {
                                opacity: 1,
                                pointerEvents: "auto",
                                duration: transitionDuration,
                            },
                            slideCenterTime - transitionDuration,
                        );

                        tl.to(
                            titleWrappers[index],
                            {
                                x: 0,
                                opacity: 1,
                                fontWeight: "900",
                                ease: "none",
                                duration: transitionDuration,
                            },
                            slideCenterTime - transitionDuration,
                        );

                        tl.to(
                            listTrack,
                            {
                                y: () =>
                                    mobileFocusLine -
                                    titleWrappers[index].offsetTop -
                                    titleWrappers[index].offsetHeight / 2,
                                ease: "none",
                                duration: transitionDuration,
                            },
                            slideCenterTime - transitionDuration,
                        );
                    }

                    if (index < totalSlides - 1) {
                        tl.to(
                            slide,
                            {
                                opacity: 0,
                                pointerEvents: "none",
                                duration: transitionDuration,
                            },
                            slideCenterTime + (1 - transitionDuration),
                        );

                        tl.to(
                            titleWrappers[index],
                            {
                                x: -50,
                                fontWeight: "300",
                                opacity: 0.5,
                                duration: transitionDuration,
                                ease: "none",
                            },
                            slideCenterTime + (1 - transitionDuration),
                        );
                    }

                    if (index < totalSlides - 2) {
                        const grandparentTime =
                            (index + 1) * timePerSlide + 0.5;
                        tl.to(
                            titleWrappers[index],
                            {
                                x: -100,
                                opacity: 0,
                                duration: transitionDuration,
                                ease: "none",
                            },
                            grandparentTime + (1 - transitionDuration),
                        );
                    }
                });

                // OUTRO ANIMATION
                const finalSlideEndTime =
                    (totalSlides - 1) * timePerSlide + 0.5;
                const outroStartTime = finalSlideEndTime + 0.5;

                tl.to(
                    slides[totalSlides - 1],
                    {
                        opacity: 0,
                        pointerEvents: "none",
                        duration: 0.5,
                        ease: "none",
                    },
                    outroStartTime,
                );

                tl.to(
                    titleWrappers[totalSlides - 1],
                    {
                        x: -100,
                        opacity: 0,
                        duration: 0.5,
                        ease: "none",
                    },
                    outroStartTime,
                );

                if (totalSlides > 1) {
                    tl.to(
                        titleWrappers[totalSlides - 2],
                        {
                            x: -100,
                            opacity: 0,
                            duration: 0.5,
                            ease: "none",
                        },
                        outroStartTime,
                    );
                }
            });

            return () => mm.revert();
        },
        { scope: projectRef },
    );

    return (
        <section
            id="projects"
            ref={projectRef}
            style={{ height: `${runwayHeight}px` }}
            className="relative block w-full gap-16 px-6 lg:px-16"
        >
            <div
                id="projects-frame"
                className="sticky top-0 block h-[calc(var(--vh,1vh)*100)] w-full overflow-hidden pt-15"
            >
                <div
                    id="projects-heading"
                    className="absolute right-0 z-10 lg:top-24"
                >
                    <h2 className="text-5xl font-bold lg:text-8xl">Projects</h2>
                </div>

                <div
                    id="projects-main"
                    className="lg:layout-guide flex h-full w-full flex-col gap-2 lg:gap-0"
                >
                    <ProjectList />

                    <div
                        id="project-preview"
                        className="relative h-full w-full overflow-hidden lg:col-span-8 lg:col-start-5 lg:pt-28"
                    >
                        {projects
                            .sort((a, b) => a.order - b.order)
                            .map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
