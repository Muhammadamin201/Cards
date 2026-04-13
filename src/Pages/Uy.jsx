import { useProvider } from "../context/context"

export default function Uy() {

  const {addCard} = useProvider()

  let info = [
    {
      id:1,
      name:"IPhone",
      price:5000
    },
    {
      id:2,
      name:"Samsung",
      price:4500
    },
    {
      id:3,
      name:"Honor",
      price:3000
    },
    {
      id:4,
      name:"Redmi",
      price:2500
    },
  ]
  return (
    <div>
       {info.map(malumot  =>(
        <div key={malumot.id} className="card">
          <h2>{malumot.name}</h2>
          <mark>{malumot.price}$</mark>
          <button onClick={() => addCard(malumot)}>Xarid qilish</button>
        </div>
        ))}
      </div>
  )
}
