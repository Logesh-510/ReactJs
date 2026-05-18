import Child from "./components/Child";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Parent Component</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Child name="Loki" age="22" city="Coimbatore" />

        <Child name="Arun" age="23" city="Chennai" />

        <Child name="Rahul" age="21" city="Madurai" />

        <Child name="Kavin" age="24" city="Salem" />

        <Child name="Vijay" age="25" city="Trichy" />
      </div>
    </div>
  );
}

export default App;