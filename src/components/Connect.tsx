import { useGSAP } from "@gsap/react";
import Button from "./Button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

const Connect = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const nameSpan = document.getElementById("second-name");
        const footerSlot = document.getElementById("name-slot   ");
        const headerLinks = document.getElementById("header-links");
        const linkSeparator = document.getElementById("link-separator");

        if (!nameSpan || !footerSlot) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "+=130%",
                end: "bottom bottom",
                scrub: true,
                pin: true,
                pinSpacing: false,
                markers: true,
            },
        });

        const state = Flip.getState([nameSpan, headerLinks]);

        footerSlot.append(nameSpan);

        tl.add(
            Flip.from(state, {
                scale: true,
                props: "fontSize,lineHeight",
                ease: "power1.inOut",
            }),
            0,
        );

        tl.to(
            "#first-name",
            {
                yPercent: -65,
                opacity: 0,
                ease: "power1.inOut",
                duration: 0.15,
            },
            0,
        )
            .to(
                ["#bottom-menu", "#bottom-line"],
                {
                    yPercent: 25,
                    opacity: 0,
                    ease: "power1.inOut",
                    duration: 0.2,
                },
                0,
            )
            .to(
                "#hero-text",
                {
                    xPercent: 25,
                    opacity: 0,
                    ease: "power1.inOut",
                },
                0,
            )
            .to(
                linkSeparator,
                {
                    opacity: 1,
                    ease: "power1.inOut",
                    duration: 0.5,
                },
                0.3,
            );
    });

    return (
        <section
            id="connect"
            ref={sectionRef}
            className="relative flex h-dvh w-full flex-col justify-center gap-16 px-6 pt-32 lg:px-16 lg:pt-24 lg:pb-10"
        >
            <div id="connect-heading" className="absolute top-24 right-16">
                <h2 className="text-8xl font-bold">Connect</h2>
            </div>

            <div
                id="connect-main"
                className="layout-guide flex h-full w-full flex-col"
            >
                <div
                    id="links"
                    className="flex flex-1 flex-col justify-center gap-2 lg:gap-4 lg:text-2xl"
                >
                    <Button icon="github" type="link" onClick={""}>
                        GitHub
                    </Button>
                    <Button icon="linkedIn" type="link" onClick={""}>
                        LinkedIn
                    </Button>
                    <Button icon="resume" type="download" onClick={""}>
                        Resume
                    </Button>
                </div>
                <div
                    id="name-slot"
                    className="flex w-full items-center justify-center text-7xl"
                ></div>
            </div>
        </section>
    );
};

export default Connect;
