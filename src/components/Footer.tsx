type FooterProps = {
    darkMode: boolean
    toggleDarkMode: () => void
}

const Footer = ({ darkMode, toggleDarkMode }: FooterProps) => {
    const footerButtons = [
        {
            name: 'Change Theme',
            icon: '',
            onClick: toggleDarkMode,
        },
        {
            name: 'Translate',
            icon: '',
        },
        {
            name: 'Version',
            icon: '',
        },
    ]

    return (
        <footer className="absolute right-16 bottom-0 flex w-full items-center justify-end gap-4 py-5">
            {footerButtons.map((button) => (
                <p key={button.name} onClick={button.onClick}>
                    {button.name}
                </p>
            ))}
        </footer>
    )
}

export default Footer
