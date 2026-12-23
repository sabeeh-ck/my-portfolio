import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "../data/skills";
import { Icon } from "./icons/Icon";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
    const componentRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const mainRef = useRef<HTMLDivElement>(null);
    const sectionRefs = useRef<HTMLElement[]>([]);
    const headerRefs = useRef<HTMLDivElement[]>([]);
    const listRefs = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const sections = sectionRefs.current;
            const headers = headerRefs.current;
            const lists = listRefs.current;

            if (!sections.length || !headers.length || !lists.length) return;

            // 1. Initial Mobile Setup
            // Group 1 list is open, Groups 2 & 3 lists start collapsed.
            gsap.set(lists.slice(1), {
                opacity: 0,
                height: 0,
                pointerEvents: "none",
            });

            const mm = gsap.matchMedia();

            mm.add("(max-width: 1023px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: componentRef.current,
                        start: "top top",
                        end: () => `+=${window.innerHeight * 2}`,
                        pin: frameRef.current,
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });

                // 🔄 TRANSITION 1: Collapse Group 1 -> Expand Group 2
                tl.to(
                    lists[0],
                    {
                        height: 0,
                        opacity: 0,
                        pointerEvents: "none",
                        duration: 0.5,
                        ease: "none",
                    },
                    0,
                );

                tl.to(
                    lists[1],
                    {
                        height: "auto",
                        opacity: 1,
                        pointerEvents: "auto",
                        duration: 0.5,
                        ease: "none",
                    },
                    0,
                );

                tl.to(
                    sections[1],
                    {
                        y: 0,
                        duration: 0.5,
                        ease: "none",
                    },
                    0,
                );

                // 🔄 TRANSITION 2: Collapse Group 2 -> Expand Group 3
                tl.to(
                    lists[1],
                    {
                        height: 0,
                        opacity: 0,
                        pointerEvents: "none",
                        duration: 0.5,
                        ease: "none",
                    },
                    0.5,
                );

                tl.to(
                    lists[2],
                    {
                        height: "auto",
                        opacity: 1,
                        pointerEvents: "auto",
                        duration: 0.5,
                        ease: "none",
                    },
                    0.5,
                );
            });

            return () => mm.revert();
        }, componentRef);

        return () => ctx.revert();
    }, []);

    const handleHeaderClick = (index: number) => {
        if (window.innerWidth >= 1024) return;

        const scrollTriggerInstance = ScrollTrigger.getAll().find(
            (st) => st.vars.pin === frameRef.current,
        );
        if (scrollTriggerInstance) {
            const start = scrollTriggerInstance.start;
            const end = scrollTriggerInstance.end;
            const totalDuration = end - start;

            const targetProgress = index === 0 ? 0 : index === 1 ? 0.25 : 0.75;

            window.scrollTo({
                top: start + totalDuration * targetProgress,
                behavior: "smooth",
            });
        }
    };

    return (
        <div
            ref={componentRef}
            id="skills"
            className="relative block w-full px-6 lg:px-16"
        >
            <div
                ref={frameRef}
                id="skills-frame"
                // 🌟 SUCCESSFUL LOCK: Applied the exact dynamic CSS variable from your project section
                className="relative block h-[calc(var(--vh,1vh)*100)] w-full pt-24 pb-8 lg:overflow-hidden"
            >
                <div
                    id="skills-heading"
                    className="absolute top-24 right-0 z-30"
                >
                    <h2 className="text-6xl font-bold lg:text-8xl">Skills</h2>
                </div>

                <div
                    ref={mainRef}
                    id="skills-main"
                    // 🌟 Applied mt-6
                    className="lg:layout-guide relative mt-6 flex w-full flex-col lg:mt-0"
                >
                    {Object.entries(skills).map(
                        ([groupName, groupSkills], index) => (
                            <section
                                key={groupName}
                                ref={(el) => {
                                    if (el) sectionRefs.current[index] = el;
                                }}
                                className={`relative flex w-full flex-col lg:col-span-2 ${groupName === "Backend" ? "lg:col-start-4" : groupName === "Tools" ? "lg:col-start-7" : ""} `}
                            >
                                {/* Header */}
                                <div
                                    ref={(el) => {
                                        if (el) headerRefs.current[index] = el;
                                    }}
                                    // 🌟 Applied pt-3
                                    className="bg-background z-20 cursor-pointer pt-3 lg:cursor-default"
                                    onClick={() => handleHeaderClick(index)}
                                >
                                    <h3 className="text-2xl font-bold lg:text-5xl">
                                        {groupName}
                                    </h3>
                                    <hr className="border-foreground/20 mt-2" />
                                </div>

                                {/* Skills List Container */}
                                <div
                                    ref={(el) => {
                                        if (el) listRefs.current[index] = el;
                                    }}
                                    className="bg-background relative z-10 flex flex-col gap-3 overflow-hidden"
                                >
                                    {groupSkills.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="border-foreground/5 flex w-full items-center justify-between border-b py-2 text-base lg:border-none lg:text-2xl"
                                            aria-label={skill.name}
                                            title={skill.name}
                                        >
                                            <span className="opacity-80">
                                                {skill.name}
                                            </span>
                                            <Icon
                                                name={skill.icon}
                                                className="size-5 lg:size-6"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        ),
                    )}
                </div>
            </div>
        </div>
    );
};

export default Skills;
