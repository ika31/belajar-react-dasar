import axios from "axios";
import { useEffect, useState } from "react";

const About = () => {
  const [Count, setCount] = useState(0);
  const [Open, setOpen] = useState(false);
  const [data, setData] = useState([]);

  // useEffect(() => {
  //   //MOUNTINGnp
  //   alert("selamat datang");

  //   UNMOUNTING;
  //   return () => {
  //     alert("selamat tinggal");
  //   };
  //   [] = updating;
  // }, []);

  // useEffect(() => {
  //   //MOUNTING
  //   alert("ini pop up");
  //   //[] = updating
  // }, []);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      console.log("res", res.data);
      setData(res.data);
    });
  }, []);
  console.log("data", data);

  return (
    <div>
      <h1>maz ahmad</h1>
      {/* CASE USE STATE NUMBER */}
      <h2>Count: {Count}</h2>
      <button
        onClick={() => {
          setCount(Count + 1);
        }}
      >
        Tambah
      </button>
      <button
        onClick={() => {
          setCount(Count - 1);
        }}
      >
        kurang
      </button>
      {/* CASE USE STATE BOLEAN */}
      {/* <button
        onClick={() => {
          setOpen(!Open);
        }}
      >
        POP UP
      </button>
      {Open &&
        (<div
          style={{
            width: "200px",
            height: "200px",
            padding: "10px",
            backgroundColor: "blue",
            marginTop: "10px",
          }}
        >
          <h4>ini pop up</h4>
        </div> */}
      {/* case maping data */}
      {data.map((item, index) => {
        return (
          <div style={{ backgroundColor: "blue", width: "300px", display: "flex", gap: "10px", padding: "10px", flexWrap: "wrap" }}>
            <h4>{item.title}</h4>
            <img src={item.image} style={{ width: "100px" }} />
            <p>${item.price}</p>
          </div>
        );
      })}
    </div>
  );
};

export default About;
