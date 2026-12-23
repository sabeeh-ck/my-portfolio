import Link from "next/link";
import Logo from "./Logo";

interface HeaderProps {}

const Header = ({}: HeaderProps) => {
    return (
        <header className="fixed top-0 z-100 flex h-32 w-full items-center justify-between px-6 lg:h-24 lg:px-16">
            <nav
                id="nav"
                className="flex flex-col gap-1 py-4 leading-normal font-bold lg:flex-row lg:items-center lg:gap-4 lg:py-0 lg:text-2xl lg:font-normal"
            >
                <div
                    id="header-links"
                    className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-4"
                >
                    <Link href={"#projects"}>Projects</Link>
                    <p className="hidden lg:block">/</p>
                    <Link href={"#skills"}>Skills</Link>
                    <p className="hidden lg:block">/</p>
                    <Link href={"#connect"}>Connect</Link>
                </div>
            </nav>

            <div className="h-full pt-4 lg:h-fit lg:pt-0">
                <Logo className="h-8 lg:h-12" />
            </div>
        </header>
    );
};

export default Header;
