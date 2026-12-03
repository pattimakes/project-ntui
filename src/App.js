import "./styles/variables.css";
import "./styles/app.css";

import Navbar from "./components/Navbar/Navbar.js";
import Router from "./Router.js";
import Footer from "./components/Footer/Footer.js";
import Typography from "./components/Typography/Typography.js";

const App = () => {
  return (
    <div className="app">
      <Navbar />
        <main className="page"> 
          <Router />
        </main>
      <Footer />
    </div>
  );
};

export default App;
