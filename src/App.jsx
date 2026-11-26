import Usercards from "./components/Usercards"
import './App.css'
import niitnPic from "./assets/nitinPic.jpg"
import viratKholi from "./assets/viratKholi.jpg"
import dhoni from "./assets/dhoni.jpg"

function App() {


  return (
    <div className="container">
      <Usercards name="Nitin" desc="desc1" image={niitnPic} style={{"border-radius":"10px"}}/>
      <Usercards name="viratr" desc="desc2" image={viratKholi} style={{"border-radius":"10px"}}/>
      <Usercards name="dhoni" desc="desc3" image={dhoni} style={{"border-radius":"10px"}}/>
    </div>
  )
}

export default App
