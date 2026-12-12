"use client";

const networks = [
    { name: "Instagram", url: "https://www.instagram.com/" },
    { name: "Facebook", url: "https://www.facebook.com/" },
    { name: "YouTube", url: "https://www.youtube.com/" },
    { name: "LinkedIn", url: "https://www.linkedin.com/" },
    { name: "TikTok", url: "https://www.tiktok.com/" },
    { name: "Threads", url: "https://www.threads.net/" },
    { name: "Pinterest", url: "https://www.pinterest.com/" },
    { name: "X", url: "https://x.com/" },
    { name: "Snapchat", url: "https://www.snapchat.com/" },
];

function NetworkIcon({ name }: { name: string }) {
    const commonProps = {
        "aria-hidden": true as const,
        className: "h-7 w-7",
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        strokeWidth: 1.8,
        viewBox: "0 0 24 24",
    };

    switch (name) {
        case "Instagram":
            return (
                <svg {...commonProps}>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
                </svg>
            );
        case "Facebook":
            return (
                <svg {...commonProps} fill="currentColor" stroke="none">
                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z" />
                </svg>
            );
        case "YouTube":
            return (
                <svg {...commonProps} fill="currentColor" stroke="none">
                    <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1a31 31 0 0 0-.5 4.9 31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
                </svg>
            );
        case "LinkedIn":
            return (
                <svg {...commonProps} fill="currentColor" stroke="none">
                    <path d="M5.2 8.4a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10h3.4v10.5H3.5V10Zm5.5 0h3.2v1.4h.1a3.5 3.5 0 0 1 3.2-1.7c3.4 0 4 2.2 4 5v5.8h-3.4v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8v5.3H9V10Z" />
                </svg>
            );
        case "TikTok":
            return (
                <svg {...commonProps}>
                    <path d="M14 3v11.2a3.7 3.7 0 1 1-3.2-3.7" />
                    <path d="M14 3c.4 2.5 2 4.2 4.5 4.5" />
                </svg>
            );
        case "Threads":
            return (
                <svg {...commonProps}>
                    <path d="M19.2 10.1c-.6-4.3-3.1-6.7-7.1-6.7-4.6 0-7.4 3.2-7.4 8.6 0 5.3 2.6 8.6 7.2 8.6 3.5 0 5.9-1.9 5.9-4.8 0-2.3-1.5-3.8-4-3.8-2.2 0-3.6 1.1-3.6 2.8 0 1.3 1 2.2 2.4 2.2 2.8 0 4.6-2.7 4.6-6.2 0-3-1.6-5.1-4.5-5.1-2.2 0-3.6 1.1-4.2 3" />
                </svg>
            );
        case "Pinterest":
            return (
                <svg {...commonProps} fill="currentColor" stroke="none">
                    <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 .1-2.9l1.3-5.4s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1.1.5 2 1.6 2 2 0 3.5-2.1 3.5-5.1 0-2.7-1.9-4.5-4.6-4.5-3.1 0-4.9 2.3-4.9 4.7 0 .9.3 1.9.8 2.4.1.2.2.3.1.6l-.3 1.1c0 .2-.2.3-.4.2-1.4-.7-2.2-2.7-2.2-4.4 0-3.6 2.6-6.9 7.4-6.9 3.9 0 6.9 2.8 6.9 6.5 0 3.9-2.5 7.1-5.9 7.1-1.2 0-2.4-.7-2.8-1.5l-.8 3.1c-.3 1.1-1 2.1-1.5 2.8A10 10 0 1 0 12 2Z" />
                </svg>
            );
        case "X":
            return (
                <svg {...commonProps}>
                    <path d="m4 4 16 16M20 4 4 20" />
                    <path d="M4.5 4.5h4l11 15h-4l-11-15Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case "Snapchat":
            return (
                <svg {...commonProps} fill="currentColor" stroke="none">
                    <path d="M12 2.2c-2.6 0-4.4 2-4.4 4.7 0 .8.1 1.7.2 2.5-.5.4-1.1.7-1.8.7-.5 0-.9-.1-1.3-.3-.3-.1-.6 0-.7.3l-.2.6c-.1.3 0 .6.3.8.8.5 1.7.7 2.6.7v.5c0 1.7-1.2 3.4-3.5 4.5-.4.2-.4.8 0 1 .8.4 1.7.6 2.6.6.3.8 1.1 1.2 2.2 1.2.8 0 1.5-.2 2.2-.6.7-.4 1.3-.6 1.8-.6s1.1.2 1.8.6c.7.4 1.4.6 2.2.6 1.1 0 1.9-.4 2.2-1.2.9 0 1.8-.2 2.6-.6.4-.2.4-.8 0-1-2.3-1.1-3.5-2.8-3.5-4.5v-.5c.9 0 1.8-.2 2.6-.7.3-.2.4-.5.3-.8l-.2-.6c-.1-.3-.4-.4-.7-.3-.4.2-.8.3-1.3.3-.7 0-1.3-.3-1.8-.7.1-.8.2-1.7.2-2.5 0-2.7-1.8-4.7-4.4-4.7Z" />
                </svg>
            );
        default:
            return null;
    }
}

export default function SocialNetwork() {
    return (
        <nav aria-label="Réseaux sociaux">
            <ul className="flex flex-wrap justify-center items-center gap-3 py-5">
                {networks.map((network) => (
                    <li key={network.name}>
                        <a
                            aria-label={network.name}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-700 text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                            href={network.url}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <NetworkIcon name={network.name} />
                        </a>
                    </li>
                ))}
            </ul>

            <div className="text-center">
                <span className="text-sm">
                    © 2026 American Honda Motor Co., Inc. All information contained herein applies to U.S. products only.
                </span>
            </div>
        </nav>
    );
}