import "./styles/variables.css";
import "./styles/app.css";

import Navbar from "./components/Navbar/Navbar.jsx";
import Router from "./Router.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Typography from "./components/Typography/Typography.jsx";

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
