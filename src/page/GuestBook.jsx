import React, { useState } from "react";

function GuestBook() {
  const [name, setName] = useState("");

  const [guests, setGuests] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") return;

    const newGuest = {
      id: Date.now(),

      name: name,

      time: new Date().toLocaleString(),
    };

    setGuests([newGuest, ...guests]);

    setName("");
  };

  return (
    <div>
      <h1>Buku Tamu</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Guest's Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "300px",
            padding: "10px",
            marginRight: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#0d6efd",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      <br />

      <h3>Daftar Pengunjung</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              No
            </th>

            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              Nama
            </th>

            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              Waktu Submit
            </th>
          </tr>
        </thead>

        <tbody>
          {guests.map((guest, index) => (
            <tr key={guest.id}>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {index + 1}
              </td>

              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                }}
              >
                {guest.name}
              </td>

              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                }}
              >
                {guest.time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GuestBook;
