import Student from "./student";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Students Info</h1>

      <Student naam="Sarthak" age={18} subject="Computer Science" />
      <Student naam="Arjun" age={18} subject="IT Engineering" />
      <Student naam="Leo" age={65} subject="Data Analytics" />
    </div>
  );
}

export default App;
