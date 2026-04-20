import React from "react";

/* =========================
   1. CONDITIONAL RENDERING (if / else)
   ========================= */
function IfElseExample({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h3>Welcome back!</h3>;
  } else {
    return <h3>Please log in</h3>;
  }
}

/* =========================
   2. TERNARY OPERATOR
   ========================= */
function TernaryExample({ isLoggedIn }) {
  return (
    <h3>
      {isLoggedIn ? "Logged In ✅" : "Logged Out ❌"}
      {/* inline нөхцөл шалгах үед илүү богино */}
    </h3>
  );
}

/* =========================
   3. SWITCH CASE
   ========================= */
function SwitchExample({ role }) {
  const renderRole = () => {
    switch (role) {
      case "admin":
        return <p>Admin Panel</p>;
      case "user":
        return <p>User Dashboard</p>;
      default:
        return <p>Guest View</p>;
    }
  };

  return <div>{renderRole()}</div>;
}

/* =========================
   4. LIST & KEYS
   ========================= */
function ListExample() {
  const items = ["Apple", "Banana", "Orange"];

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>
          {item}
          {/* key → React-д аль элемент өөрчлөгдсөнийг танихад хэрэгтэй */}
        </li>
      ))}
    </ul>
  );
}

/* =========================
   5. RENDER PROPS
   ========================= */
function MouseTracker({ render }) {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      style={{ height: "100px", border: "1px solid black" }}
    >
      {render(pos)}
      {/* render prop → функц дамжуулж UI-г гаднаас удирдах */}
    </div>
  );
}

/* =========================
   6. HIGH ORDER COMPONENT (HOC)
   ========================= */
function withLoading(Component) {
  return function WrappedComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <p>Loading...</p>;
    }
    return <Component {...props} />;
  };
}

function DataComponent({ data }) {
  return <div>Data: {data}</div>;
}

const EnhancedComponent = withLoading(DataComponent);
/* HOC → component-г wrapper хийж нэмэлт behavior нэмдэг */

/* =========================
   7. COMPOSITION
   ========================= */
function Card({ children }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      {children}
      {/* composition → component дотор өөр component/element оруулах */}
    </div>
  );
}

/* =========================
   MAIN APP
   ========================= */
export default function App() {
  return (
    <div>
      <h2>React Concepts Demo</h2>

      {/* 1. if/else */}
      <IfElseExample isLoggedIn={true} />

      {/* 2. ternary */}
      <TernaryExample isLoggedIn={false} />

      {/* 3. switch */}
      <SwitchExample role="admin" />

      {/* 4. list & keys */}
      <ListExample />

      {/* 5. render props */}
      <MouseTracker
        render={({ x, y }) => (
          <p>
            Mouse: {x}, {y}
          </p>
        )}
      />

      {/* 6. HOC */}
      <EnhancedComponent isLoading={false} data="Hello World" />

      {/* 7. composition */}
      <Card>
        <h4>Title</h4>
        <p>This is inside Card (children)</p>
      </Card>
    </div>
  );
}