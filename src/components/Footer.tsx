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
        <footer className="flex items-center justify-end gap-4">
            {footerButtons.map((button) => (
                <p key={button.name} onClick={button.onClick}>
                    {button.name}
                </p>
            ))}
        </footer>
    )
}

export default Footer
