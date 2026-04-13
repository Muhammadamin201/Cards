import { Link } from 'react-router-dom'
import { useProvider } from '../context/context'

export default function Navbar() {

  const{ card } = useProvider()

  return (
    <div>
        <div className="container bg-black">
            <h2>LOGOTIP</h2>
        <ul>
            <Link to='/uy'>Uy</Link>
            <Link to='/dokon'>Do'kon</Link>
            <Link to='/savatcha'>Savatcha {card.length}</Link>
        </ul>
        </div>
    </div>
  )
}
