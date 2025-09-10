import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import image1 from './assets/shopping (1).webp'
import image2 from './assets/shopping (2).webp'
import image3 from './assets/shopping (3).webp'
import image4 from './assets/shopping (4).webp'


import ClothesCards from './Clothes';
function App() {
  const Clothesitems = [
    {
      "image" : image1,
      "brand" : "uspolo",
      "price" : 2999,
    },
    {
      "image" : image2,
      "brand" : "snitch",
      "price" : 4999,
    },
    {
      "image" : image3,
      "brand" : "RareRabbit",
      "price" : 7999,
    },
    {
      "image" : image4,
      "brand" : "Zara",
      "price" : 5999,
    }
  ]
  return (
    <>
      <h1>Clothings</h1>
      <ClothesCards MyItems = {Clothesitems}/>
    </>
  )
}

export default App
