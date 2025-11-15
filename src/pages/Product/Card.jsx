const Card = (props) => {
  return (
    <div style={{ width: "250px", heigt: "250px", padding: "10px", backgroundColor: "green" }}>
      <img
        src={props.img}
        style={{
          width: "150px",
          height: "150px",
          objectFit: "cover",
        }}
      />
      <h1>{props.nama || "-"}</h1>
      <p style={{}}>harga: {props.harga}</p>
    </div>
  );
};

export default Card;
// style={{ width: "100%", height: "150px", borderRadius: "10px" }}
