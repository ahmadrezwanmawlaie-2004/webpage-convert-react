import { navbarData } from "../data";

const Navbar = () => {
  return (
    <section id="navbar" className="navbar">
      {navbarData.map((object) => {
        const { id, text, href } = object;
        return (
          <div key={id}>
            <a href={href}>{text}</a>
          </div>
        );
      })}
    </section>
  );
};
export default Navbar;
