function Villager(props) {
  const personalityClass = props.personality.toLowerCase()

  return (
    <article className={`villager-card ${personalityClass}`}>
      <img
        src={props.image}
        alt={props.name}
        className="villager-image"
      />

      <div className="villager-info">
        <h2>{props.name}</h2>

        <ul>
          <li><strong>Personality:</strong> {props.personality}</li>
          <li><strong>Species:</strong> {props.species}</li>
          <li><strong>Birthday:</strong> {props.birthday}</li>
          <li><strong>Catchphrase:</strong> "{props.catchphrase}"</li>
          <li><strong>Hobby:</strong> {props.hobby}</li>
        </ul>

      </div>
    </article>
  )
}

export default Villager