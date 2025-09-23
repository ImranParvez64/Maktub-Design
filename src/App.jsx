import Contact from "./Components/Contact"
import Footer from "./Components/Footer"
import Header from "./Components/Header"
import Hero from "./Components/Hero"
import Navbar from "./Components/Navbar"

function App() {


  return (
    <>
    <div className="bg-[#F9F9FE]">
      <Header></Header>
      <Navbar></Navbar>
      <Hero></Hero>
      <Contact></Contact>
      <Footer></Footer>
    </div>
    </>
  )
}

export default App
