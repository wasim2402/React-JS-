const Card = (props) => {
  return (
    <div>
      <input type="text" onChange={(e) => props.setName(e.target.value)} />
      <p>
        Children value- {props.title} : {props.name}
      </p>
    </div>
  );
};

export default Card;
