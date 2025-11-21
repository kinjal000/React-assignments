function Student({ naam, age, subject }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <h3>{naam}</h3>
      <p>Age: {age}</p>
      <p>Subject: {subject}</p>
      <hr />
    </div>
  );
}

export default Student;
