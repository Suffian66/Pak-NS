
const TopBar = () => {
    return (
      <div className="pakns-topbar">
        <div className="pakns-topbar-container">
          <div className="topbar-message">
            {/* <span className="topbar-status-dot" /> */}
            {/* <span>Empowering businesses through smarter technology</span> */}
          </div>
  
          <div className="topbar-contact">
            <a href="mailto:info@pakns.com">
              <span>✉</span> info@pakns.com
            </a>
            <span className="topbar-divider" />
            <a href="https://www.linkedin.com" target="_blank">Connect us on LinkedIn <span>↗</span></a>
          </div>
        </div>
      </div>
    );
  };
  
  export default TopBar;
  