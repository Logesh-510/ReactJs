function Child(props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        margin: "15px",
        borderRadius: "10px",
        width: "250px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      <h2>User Details</h2>

      <p>
        <strong>Name:</strong> {props.name}
      </p>

      <p>
        <strong>Age:</strong> {props.age}
      </p>

      <p>
        <strong>City:</strong> {props.city}
      </p>
    </div>
  );
}

export default Child;