// styles
import './menu.scss';

interface MenuProps {
  children?: React.ReactNode;
}

const Menu = ({ children }: MenuProps) => {
  return (
    <div className="menu-wrapper">
      {children}

      <div className="menu">
        <a href="https://www.youtube.com/watch?v=nWCct8XbQD0" target="_blank" rel="noopener noreferrer">Trailer</a>
      </div>
    </div>
  );
};

export default Menu;
