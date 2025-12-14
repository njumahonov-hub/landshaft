import { useState } from "react";

function App() {
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [allLandshaft, setAllLandshaft] = useState([]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !name || !photo) return alert("Fill all fields");

    const formData = new FormData();
    formData.append("category", category);
    formData.append("name", name);
    formData.append("photo", photo);
    try {
      const res = await fetch("http://localhost:4001/add_landshaft", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Server response:", data);

      alert(`Added: ${data.data.name} (${data.data.category})`);

      // reset form
      setCategory("");
      setName("");
      setPhoto(null);
      setPreview("");
    } catch (err) {
      console.error(err);
    }
  };
  const getAllLandshaft = async () => {
    try {
      const res = await fetch("http://localhost:4001/all_landshaft");
      const data = await res.json();
      setAllLandshaft(data);
    } catch (err) {
      console.error(err);
    }
  };

  // button click to load all
  const handleLoadAll = () => {
    getAllLandshaft();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Landshaft</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <input type="file" onChange={handleFileChange} required />
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{ width: "200px", marginTop: "10px" }}
          />
        )}
        <br />
        <button type="submit" style={{ marginTop: "10px" }}>
          Add Landshaft
        </button>
      </form>

      <hr style={{ margin: "20px 0" }} />

      <button onClick={handleLoadAll}>See all Landshaft</button>

      <div style={{ marginTop: "20px" }}>
        {allLandshaft.length === 0 && <p>No landshaft found.</p>}
        {allLandshaft.map((item) => (
          <div
            key={item.id}
              className="land-item"
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src={item.img} // filePath bilan backend’dan kelgan
              alt={item.name}
              style={{ width: "100px", marginRight: "10px" }}
            />
            <div>
              <p>
                <strong>Name:</strong> {item.name}
              </p>
              <p>
                <strong>Category:</strong> {item.category}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
