import "./styles/SideMenu.css";

type SideMenuProps = {
  isSideMenuOpen: boolean;
  showSideMenu: () => void;
};

const SideMenu = ({ isSideMenuOpen, showSideMenu }: SideMenuProps) => {
  return (
    <div
      className={
        isSideMenuOpen
          ? "side-menu side-menu-shown"
          : "side-menu side-menu-hidden"
      }
    >
      <label
        className={
          isSideMenuOpen
            ? "menu-icon menu-icon-open"
            : "menu-icon menu-icon-closed"
        }
        htmlFor="menu-toggle"
        onClick={showSideMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </label>
      <h1 className="side-menu-title">Step Out</h1>
      <div>
        <ul className="side-menu-list">
          <li className="menu-item">Item 1</li>
          <li className="menu-item">Item 2</li>
          <li className="menu-item">Item 3</li>
        </ul>
      </div>
    </div>
  );
};

export default SideMenu;
