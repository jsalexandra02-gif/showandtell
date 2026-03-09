import "./App.css"
import Villager from "./Villager"
import logo from "./assets/acnhvillagerhunting.png"

import anicottiImg from "./acnhvillagers/Anicotti.png"
import cherryImg from "./acnhvillagers/Cherry.png"
import daisyImg from "./acnhvillagers/Daisy.png"
import gayleImg from "./acnhvillagers/Gayle.png"
import hornsbyImg from "./acnhvillagers/Hornsby.png"
import leopoldImg from "./acnhvillagers/Leopold.png"
import pashminaImg from "./acnhvillagers/Pashmina.png"
import stellaImg from "./acnhvillagers/Stella.png"
import tangyImg from "./acnhvillagers/Tangy.png"
import tiaImg from "./acnhvillagers/Tia.png"

function App() {
  const villagers = [
    {
      name: "Anicotti",
      personality: "Peppy",
      species: "Mouse",
      birthday: "February 24",
      catchphrase: "cannoli",
      hobby: "Fashion",
      image: anicottiImg
    },
    {
      name: "Cherry",
      personality: "Sisterly",
      species: "Dog",
      birthday: "May 11",
      catchphrase: "what what",
      hobby: "Music",
      image: cherryImg
    },
    {
      name: "Daisy",
      personality: "Normal",
      species: "Dog",
      birthday: "November 16",
      catchphrase: "bow-WOW",
      hobby: "Education",
      image: daisyImg
    },
    {
      name: "Gayle",
      personality: "Normal",
      species: "Alligator",
      birthday: "May 17",
      catchphrase: "snacky",
      hobby: "Nature",
      image: gayleImg
    },
    {
      name: "Hornsby",
      personality: "Lazy",
      species: "Rhino",
      birthday: "March 20",
      catchphrase: "schnozzle",
      hobby: "Nature",
      image: hornsbyImg
    },
    {
      name: "Leopold",
      personality: "Smug",
      species: "Lion",
      birthday: "August 14",
      catchphrase: "lion cub",
      hobby: "Education",
      image: leopoldImg
    },
    {
      name: "Pashmina",
      personality: "Sisterly",
      species: "Goat",
      birthday: "December 26",
      catchphrase: "kidders",
      hobby: "Music",
      image: pashminaImg
    },
    {
      name: "Stella",
      personality: "Normal",
      species: "Sheep",
      birthday: "April 9",
      catchphrase: "baa-dabing",
      hobby: "Nature",
      image: stellaImg
    },
    {
      name: "Tangy",
      personality: "Peppy",
      species: "Cat",
      birthday: "June 17",
      catchphrase: "reeeeOWR",
      hobby: "Music",
      image: tangyImg
    },
    {
      name: "Tia",
      personality: "Normal",
      species: "Elephant",
      birthday: "November 18",
      catchphrase: "teacup",
      hobby: "Nature",
      image: tiaImg
    }
  ]

  return (
    <div className="app">
      <header className="hero">
        <img src={logo} alt="Villager Hunting logo" className="logo" />
        <p className="subtitle">
          A current list of villagers to find on my island and ones I hope will live there eventually.
        </p>
      </header>

      <section className="villager-list">
        {villagers.map((villager) => (
          <Villager
            key={villager.name}
            name={villager.name}
            personality={villager.personality}
            species={villager.species}
            birthday={villager.birthday}
            catchphrase={villager.catchphrase}
            hobby={villager.hobby}
            image={villager.image}
          />
        ))}
      </section>
    </div>
  )
}

export default App