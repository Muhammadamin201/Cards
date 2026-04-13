import React from 'react'
import { useProvider } from '../context/context'

export default function Savatcha() {

  const {card,RemoveCard} = useProvider()

    return (
    <div>
     {card.map(malumot  =>(
        <div key={malumot.id} className="card">
          <h2>{malumot.name}</h2>
          <mark>{malumot.price}$</mark>
          <button onClick={() => RemoveCard(malumot.id)}>O'chirish</button>
        </div>
        ))}

    </div>
  )
}
