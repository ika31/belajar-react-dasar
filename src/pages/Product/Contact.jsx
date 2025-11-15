import Card from "./Card";

const Contact = () => {
  return (
    <div>
      <h1>contact</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        <Card img="https://tse1.mm.bing.net/th/id/OIP.4t9FtN4bKkkDzw3qlSEldAHaFa?pid=Api&P=0&h=180" nama="Vivo" harga="5.000.000" />
        <Card img="https://4.bp.blogspot.com/-3iVX8fZiMAQ/Ubv_59pEcJI/AAAAAAAAAUg/E5MK09MjuwY/s1600/Gambar-gambar+bunga+yang+indah+Paling+Cantik+dipandang+3.jpg" nama="Samsung" harga="4.000.000" />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};

export default Contact;
