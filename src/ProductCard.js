import { useState } from "react";

// 🎨 Style
const styles = {
  card: {
    width: "250px",
    padding: "20px",
    borderRadius: "15px",
    background: "#eee",
    fontFamily: "sans-serif"
  },
  image: {
    height: "120px",
    background: "#ccc",
    borderRadius: "10px",
    marginBottom: "10px"
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    margin: "10px 0"
  },
  color: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    cursor: "pointer"
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "20px",
    border: "none",
    background: "#2ec4d6",
    color: "white",
    cursor: "pointer"
  }
};

// 🧩 Component
function ProductCard(props) { // component zarlah
  const [size, setSize] = useState(10);
  const [color, setColor] = useState("blue");

  const colors = ["blue", "green", "pink", "red"];

  return (
    <div style={styles.card}>
      <div style={styles.image}></div>

      <div style={styles.row}>
        <h3>{props.name}</h3>
        <span>{props.price}</span>
      </div>

      <p>Color</p>
      <div style={styles.row}>
        {colors.map((c) => (
          <div
            key={c}
            onClick={() => setColor(c)}
            style={{
              ...styles.color,
              backgroundColor: c,
              border: color === c ? "2px solid black" : "none"
            }}
          />
        ))}
      </div>

      <p>Size</p>
      <div style={styles.row}>
        <button onClick={() => setSize(size - 1)}>-</button>
        <span>{size}</span>
        <button onClick={() => setSize(size + 1)}>+</button>
      </div>

      <button style={styles.button}>ADD TO CARD</button>
    </div>
  );
}

export default ProductCard; 
// ProductCard componentee export hiisen