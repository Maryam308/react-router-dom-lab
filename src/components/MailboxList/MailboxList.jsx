import { Link } from "react-router";
const PokemonList = (props) => {
  return (
    <>
      <h2>Pokemon</h2>
      <ul>
        {props.pokemon.map((currentMailbox) => (
          <li key={currentMailbox.name}>
            <Link to={`/pokemon/${currentMailbox._id}`}>
              {currentMailbox.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default MailboxList;
