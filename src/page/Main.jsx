import React from "react";

import Catalog from "../component/Catalog";

function Main() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        📚 Katalog Perpustakaan
      </h1>

      <Catalog />
    </div>
  );
}

export default Main;
