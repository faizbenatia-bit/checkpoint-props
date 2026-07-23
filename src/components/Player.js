import Card from "react-bootstrap/Card";


function Player({
  name="unknown player",
  team="unknown team",
  nationality="unknown nationality",
  jerseyNumber="unknown jersey number",
  age="unknown age",
  image="https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
}) {
  return (
    <Card
      style={{
        width: "20rem",
        margin: "20px",
        textAlign: "center",
        boxShadow: "0px 0px 10px gray",
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        style={{
          height: "300px",
          objectFit: "cover",
        }}
      />

      <Card.Body>

        <Card.Title>{name}</Card.Title>

        <Card.Text>

          <strong>Equipe :</strong> {team}
          <br />

          <strong>Nationalité :</strong> {nationality}
          <br />

          <strong>Numéro :</strong> {jerseyNumber}
          <br />

          <strong>Age :</strong> {age}

        </Card.Text>

      </Card.Body>
    </Card>
  );
}



export default Player;