import { Routes,Route} from 'react-router-dom'
import Navbar from './Companents/Navbar'
import Uy from './/Pages/Uy'
import Dokon from './/Pages/Dokon'
import Savatcha from './/Pages/Savatcha'

export default function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/uy" element={<Uy/>}></Route>
        <Route path="/dokon" element={<Dokon/>}></Route>
        <Route path="/savatcha" element={<Savatcha/>}></Route>
      </Routes>
    </div>
  )
}
