import Body from "./Body";
import Header from "./Header";
import Navbar from "./Navbar";

const Dashboard = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <div className="lineSeperator"></div>
      <Body />
    </div>
  );
};
export default Dashboard;
