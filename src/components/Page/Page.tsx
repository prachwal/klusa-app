/**
 * @fileoverview Komponent strony w KLUSA-APP.
    return (
        <div style={pageStyles}>
            <main style={contentStyles}>
                <Header
                    isLoggedIn={isLoggedIn}
                    onLogin={() => setIsLoggedIn(true)}
                    onLogout={() => setIsLoggedIn(false)}
                    onCreateAccount={() => setIsLoggedIn(true)}
                />
                <h2 style={headingStyles}>Pages in Storybook</h2>
                <p style={paragraphStyles}>
                    We recommend building UIs with a{' '}
                    <a href="https://componentdriven.org" target="_blank" rel="noopener noreferrer" style={{ color: '#0077b6', textDecoration: 'underline' }}>
                        <strong>component-driven</strong>
                    </a>{' '}
                    process starting with atomic components and ending with pages.
                </p>
                <p style={paragraphStyles}>
                    Render pages with mock data. This makes it easy to build and review page states without
                    needing to navigate to them in your app. Here are some handy patterns for managing page
                    data in Storybook:
                </p>
                <ul style={{ color: '#374151', fontSize: '1rem', marginLeft: '1.2em' }}>
                    <li>
                        Use a higher-level connected component. Storybook helps you compose such data from the
                        "args" of child component stories
                    </li>
                    <li>
                        Assemble data in the page component from your services. You can mock these services out
                        using Storybook.
                    </li>
                </ul>
                <p style={paragraphStyles}>
                    Get a guided tutorial on component-driven development at{' '}
                    <a href="https://storybook.js.org/tutorials/" target="_blank" rel="noopener noreferrer" style={{ color: '#0077b6', textDecoration: 'underline' }}>
                        Storybook tutorials
                    </a>
                    . Read more in the{' '}
                    <a href="https://storybook.js.org/docs" target="_blank" rel="noopener noreferrer" style={{ color: '#0077b6', textDecoration: 'underline' }}>
                        docs
                    </a>
                    .
                </p>
                <div style={tipWrapperStyles}>
                    <span style={tipStyles}>Tip</span> Adjust the width of the canvas with the{' '}
                    <svg width="16" height="16" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px' }}>
                        <g fill="none" fillRule="evenodd">
                            <path
                                d="M1.5 5.2h4.8c.3 0 .5.2.5.4v5.1c-.1.2-.3.3-.4.3H1.4a.5.5 0 01-.5-.4V5.7c0-.3.2-.5.5-.5zm0-2.1h6.9c.3 0 .5.2.5.4v7a.5.5 0 01-1 0V4H1.5a.5.5 0 010-1zm0-2.1h9c.3 0 .5.2.5.4v9.1a.5.5 0 01-1 0V2H1.5a.5.5 0 010-1zm4.3 5.2H2V10h3.8V6.2z"
                                id="a"
                                fill="#009688"
                            />
                        </g>
                    </svg>
                    Viewports addon in the toolbar
                </div>
            </main>
        </div>
    );
 * @example
 * <Page />
 * @public
 */
const pageStyles: React.CSSProperties = {
    minHeight: "100vh",
    background: "var(--color-bg-light)",
    padding: "32px",
    boxSizing: "border-box",
};

const contentStyles: React.CSSProperties = {
    maxWidth: "700px",
    margin: "0 auto",
    background: "var(--color-surface)",
    borderRadius: "12px",
    boxShadow: "0 2px 8px var(--color-shadow)",
    padding: "32px",
};

const headingStyles: React.CSSProperties = {
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "16px",
    color: "var(--color-text)",
};

const paragraphStyles: React.CSSProperties = {
    fontSize: "1.1rem",
    color: "var(--color-text)",
    marginBottom: "16px",
};

const tipWrapperStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    background: "var(--color-info, #e0f7fa)",
    borderRadius: "8px",
    padding: "12px 16px",
    marginTop: "24px",
    fontSize: "1rem",
    color: "var(--color-info, #009688)",
};

const tipStyles: React.CSSProperties = {
    fontWeight: 700,
    marginRight: "8px",
};

export function Page() {

    return (
        <div style={pageStyles}>

            <main style={contentStyles}>
                <h2 style={headingStyles}>Pages in Storybook</h2>
                <p style={paragraphStyles}>
                    We recommend building UIs with a{' '}
                    <a
                        href="https://componentdriven.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#0077b6', textDecoration: 'underline' }}
                    >
                        <strong>component-driven</strong>
                    </a>
                    {' '}
                    process starting with atomic components and ending with pages.
                </p>
                <p style={paragraphStyles}>
                    Render pages with mock data. This makes it easy to build and review page states without
                    needing to navigate to them in your app. Here are some handy patterns for managing page
                    data in Storybook:
                </p>
                <ul style={{ color: '#374151', fontSize: '1rem', marginLeft: '1.2em' }}>
                    <li>
                        Use a higher-level connected component. Storybook helps you compose such data from the
                        "args" of child component stories
                    </li>
                    <li>
                        Assemble data in the page component from your services. You can mock these services out
                        using Storybook.
                    </li>
                </ul>
                <p style={paragraphStyles}>
                    Get a guided tutorial on component-driven development at{' '}
                    <a
                        href="https://storybook.js.org/tutorials/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#0077b6', textDecoration: 'underline' }}
                    >
                        Storybook tutorials
                    </a>
                    . Read more in the{' '}
                    <a
                        href="https://storybook.js.org/docs"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#0077b6', textDecoration: 'underline' }}
                    >
                        docs
                    </a>
                    .
                </p>
                <div style={tipWrapperStyles}>
                    <span style={tipStyles}>Tip</span> Adjust the width of the canvas with the{' '}
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 12 12"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginRight: '8px' }}
                    >
                        <g fill="none" fillRule="evenodd">
                            <path
                                d="M1.5 5.2h4.8c.3 0 .5.2.5.4v5.1c-.1.2-.3.3-.4.3H1.4a.5.5 0 01-.5-.4V5.7c0-.3.2-.5.5-.5zm0-2.1h6.9c.3 0 .5.2.5.4v7a.5.5 0 01-1 0V4H1.5a.5.5 0 010-1zm0-2.1h9c.3 0 .5.2.5.4v9.1a.5.5 0 01-1 0V2H1.5a.5.5 0 010-1zm4.3 5.2H2V10h3.8V6.2z"
                                fill="#009688"
                            />
                        </g>
                    </svg>
                    Viewports addon in the toolbar
                </div>
            </main>
        </div>
    );
}
