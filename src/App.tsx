import About from "./components/About"
import Compétences from "./components/Compétences"
import Footer from "./components/Footer"
import   Home  from "./components/Home"
import Navbar from "./components/Navbar"
import Projets from "./components/Projets"
export default function App() {
  return (
    <div>
      <div className="p-5 md:px-[10%]">
        <Navbar />
        <Home />
        <About />
        <div className="p-5 md:px-[10%]">
          <Compétences />
          <Projets />
        </div>
        <Footer />
    </div>
    </div>
  )
}
