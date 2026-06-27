import React, { useState, useRef, useEffect } from "react";

function AboutHook() {
  const [title] = useState("About");

  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current.style.color = "#0d6efd";
  }, []);

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h1 ref={headingRef}>{title}</h1>

      <hr />

      <p>
        Website Katalog Perpustakaan ini dibuat menggunakan React Hook sebagai
        implementasi dari Pertemuan 15.
      </p>

      <br />

      <p>Fitur yang tersedia pada aplikasi:</p>

      <ul>
        <li>📚 Katalog Buku</li>

        <li>🔖 Bookmark Buku</li>

        <li>👍 Like Buku</li>

        <li>📝 Guest Book</li>

        <li>❓ FAQ</li>
      </ul>
    </div>
  );
}

export default AboutHook;
