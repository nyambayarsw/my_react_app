function App1() {
  return (
    <div>
      <style>{`
        body {
          margin: 0;
          font-family: sans-serif;
        }

        /* Navbar */
        .navbar {
          display: flex;
          justify-content: space-between;
          padding: 20px;
          background: #7aa893;
          color: white;
        }

        .menu span {
          margin: 0 10px;
          cursor: pointer;
        }

        /* Cards */
        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          padding: 40px;
          background: #c8d8cf;
        }

        .card {
          background: transparent;
        }

        .image {
          height: 120px;
          background: #bfc7c9;
          border-radius: 10px;
          margin-bottom: 10px;
        }

        .line {
          height: 10px;
          background: #aaa;
          margin: 8px 0;
          border-radius: 5px;
        }

        .line.big {
          height: 12px;
          background: #555;
        }

        /* Footer */
        .footer {
          display: flex;
          gap: 20px;
          padding: 30px;
          background: #7aa893;
        }

        .footer-box {
          width: 120px;
          height: 80px;
          background: #bfc7c9;
          border-radius: 10px;
        }

        .footer-text {
          flex: 1;
          height: 60px;
          background: #cfd8d3;
          border-radius: 10px;
        }
      `}</style>

      {/* Navbar */}
      <div className="navbar">
        <div className="logo">LOGO</div>

        <div className="menu">
          <span>MENU 1</span>
          <span>MENU 2</span>
          <span>MENU 3</span>
          <span>MENU 4</span>
        </div>
      </div>

      {/* Cards */}
      <div className="cards">
        <Card />
        <Card />
        <Card />
      </div>

      {/* Footer */}
      <div className="footer">
        <div className="footer-box"></div>
        <div className="footer-text"></div>
        <div className="footer-text"></div>
        <div className="footer-text"></div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="card">
      <div className="image"></div>
      <div className="line big"></div>
      <div className="line"></div>
      <div className="line"></div>
    </div>
  );
}

export default App1;