function Host({ name, picture }) {
  return (
    <div className="property-host">
      <p className="host-name">{name}</p>
      <img className="host-picture" src={picture} alt={`Portrait of ${name}`} />
    </div>
  );
}

export default Host;
