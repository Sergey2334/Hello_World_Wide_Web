export function CustomConnectFourIcon({size = 24, className = '',}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >

            <circle cx="4.5" cy="14.5" r="2"/>
            <circle cx="4.5" cy="19.5" r="2" fill="currentColor"/>
            <circle cx="9.5" cy="14.5" r="2" fill="currentColor"/>
            <circle cx="14.5" cy="9.5" r="2"/>
            <circle cx="14.5" cy="4.5" r="2" fill="currentColor"/>

            <circle cx="9.5" cy="9.5" r="2"/>
            <circle cx="9.5" cy="19.5" r="2" fill="currentColor"/>

            <circle cx="14.5" cy="19.5" r="2"/>
            <circle cx="14.5" cy="14.5" r="2"/>

            <circle cx="19.5" cy="19.5" r="2"/>
            <circle cx="19.5" cy="14.5" r="2" fill="currentColor"/>
            <circle cx="19.5" cy="9.5" r="2"/>
        </svg>
    );
}