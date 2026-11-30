import Header from "./companents/Header/Header";
import Card from "./companents/card/card";
import Footer from "./companents/footer/footer";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Header />

     <div className="cards">
       <Card />
      <Card />
      <Card />
     </div>

      <Footer />
    </div>
  );
}

export default App;