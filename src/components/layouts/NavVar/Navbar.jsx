import logo from '../../../assets/Button container.png';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav>
      <div className="container">
        <div className={styles['nav-perent']}>
          <div className="navlogo">
            <img src={logo} />
          </div>

          <div className={`${styles.Navcontent}  `}>
            <ul className={`${styles.links} d-flex `}>
              <li>Home</li>
              <li>Find Job</li>
              <li>About Us</li>
              <li> Contact </li>
            </ul>

            <div className="group-btns d-flex align-items-center gap-2 ms-5">
              <button className="  btn btn-success"> Register</button>
              <button className="  btn btn-success"> login </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
