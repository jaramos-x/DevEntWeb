import Navbar from "./Components/Navbar";
import Footer from "./Footer/Footer";
import Inicio from "./Components/Inicio/Inicio";
import "./App.css";


function App() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "65vh", maxWidth: "1440px", margin: "0 auto" }}>
        <Inicio />
      </main>
      <Footer />
    </>
  );
}

export default App;