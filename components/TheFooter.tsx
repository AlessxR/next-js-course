const TheFooter = () => {
    return (
        <footer className="site-footer">
            <div className="site-footer-inner container">
                <span>
                    © {new Date().getFullYear()} <span className="footer-name">AlexandrM</span>
                </span>
                <span>Built with Next.js</span>
            </div>
        </footer>
    );
};

export { TheFooter };
