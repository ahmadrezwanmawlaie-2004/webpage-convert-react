import icon from "../assets/img/logoIcon.jpg";
import userIcon from "../assets/img/user.png";
const Header = () => {
  return (
    <section id="header" className="header">
      <div className="hTitle">
        <h3>common app</h3>
        <img src={icon} alt="title" />
      </div>
      <div className="userInfo">
        <div>
          <img src={userIcon} alt="userIcon" />
        </div>
        <div className="userDetails">
          <p>Welcome, Ahmad Rezwan!</p>
          <p>CAID: 6384749374</p>
          <p>ahmadrezwanmawlaie@gmail.com</p>
        </div>
        <div className="loginButton">
          <button type="button">
            <a href="login.html">Login</a>
          </button>
        </div>
      </div>
    </section>
  );
};
export default Header;
