import { universityData } from "../data";

const Body = () => {
  return (
    <section id="bodySec" className="bodySec">
      <div className="bodyContent">
        <h1>Dashboard</h1>
        <div className="line1"></div>
        <div className="unContent">
          {universityData.map((object) => {
            const { id, src, text } = object;
            return (
              <div key={id}>
                <div>
                  <img src={src} alt={text} />
                </div>
                <div className="text">{text}</div>
                <div className="text">Remove</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Body;
