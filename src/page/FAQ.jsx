import React from "react";

function FAQ() {
  const faqData = [
    {
      question: "Apa itu Website Perpustakaan?",
      answer:
        "Website yang digunakan untuk menampilkan katalog buku dan informasi perpustakaan.",
    },

    {
      question: "Bagaimana cara melakukan Bookmark?",
      answer: "Klik ikon Bookmark pada kartu buku yang diinginkan.",
    },

    {
      question: "Bagaimana cara memberikan Like?",
      answer:
        "Klik ikon Like pada kartu buku, maka jumlah Like akan bertambah.",
    },

    {
      question: "Apakah data GuestBook disimpan permanen?",
      answer:
        "Tidak. Data hanya disimpan sementara selama aplikasi dijalankan.",
    },
  ];

  return (
    <div>
      <h1>Frequently Asked Questions (FAQ)</h1>

      <br />

      {faqData.map((item, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#0d6efd" }}>
            {index + 1}. {item.question}
          </h3>

          <p style={{ marginTop: "10px" }}>{item.answer}</p>
        </div>
      ))}
    </div>
  );
}

export default FAQ;
