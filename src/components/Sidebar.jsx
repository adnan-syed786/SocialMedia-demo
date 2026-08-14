const Sidebar = (props) => {
  return (
    <div>
      <div
        className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark sidebar"
        style={{ width: "280px" }}
      >
        {/* Header / Brand */}
        <a
          href="/"
          className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
        >
          <svg
            className="bi pe-none me-2"
            width="40"
            height="32"
            aria-hidden="true"
          >
            <use xlinkHref="#bootstrap" />
          </svg>
          <span className="fs-4">Sidebar</span>
        </a>
        <hr />

        {/* Navigation Links */}
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item" onClick={()=>{console.log("clicked")
            props.setSelectedTab("Home")}}>
            <a
              href="#"
              className={`nav-link text-white ${
                props.selectedTab === "Home" ? "active" : ""
              }`}
            >
              <svg
                className="bi pe-none me-2"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <use xlinkHref="#home" />
              </svg>
              Home
            </a>
          </li>
          <li onClick={() =>{ 
          props.setSelectedTab("Create Post")}}>
            <a
              href="#"
              className={`nav-link text-white ${
                props.selectedTab === "Create Post" ? "active" : ""
              }`}
            >
              <svg
                className="bi pe-none me-2"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <use xlinkHref="#speedometer2" />
              </svg>
              Create Post
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default Sidebar;
