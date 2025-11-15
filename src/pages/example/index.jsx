import { useFormik } from "formik";
import { useMemo, useState, useEffect } from "react";
import { validationSchema } from "./validationSchema";
import axios from "axios";
const Example = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [data, setData] = useState([]);

  const calculation = (Number) => {
    console.log("hitung ulang");

    let result = 0;
    for (let index = 0; index < 1000000; index++) {
      result += index * Number;
    }
    return result;
  };

  //use formik
  const formik = useFormik({
    initialValues: {
      nama: "", //field/keay nama
      password: "", //field/key password
      email: "",
      kk: "",
    },
    validationSchema: validationSchema,

    onSubmit: (values) => {
      //integrasi api
      axios
        .post("https://crudcrud.com/api/c05908f147534f10a4b8b8e4bd846f11/users", values)
        //then jika berhasil
        .then((res) => {
          alert("sukses isi form");
          console.log("res", res);
          getData();
          formik.resetForm();
          //catch jika gagal
        })
        .catch((err) => {
          console.log("err", err);
        });
    },
  });
  console.log("formik", formik.values);

  const getData = () => {
    axios
      .get("https://crudcrud.com/api/c05908f147534f10a4b8b8e4bd846f11/users")
      //then jika berhasil
      .then((res) => {
        setData(res.data);
        //catch jika gagal
      })
      .catch((err) => {
        console.log("err", err);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  console.log("data", data);

  const handleDelete = async (user) => {
    toast.dismiss();

    const confirmToast = toast.info(
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <p>apakah anda yakin ingin menghapus data ini?</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            onClick={async () => {
              toast.dismiss(confirmToast); // Tutup konfirmasi

              try {
                await axios.delete(`https://crudcrud.com/api/75051e3e3cab43ea85973b7b8d931dd1/users/${user._id}`);
                toast.success("Data berhasil dihapus ✅");
                getData();
              } catch (error) {
                console.error("error", error);
                toast.error("Gagal menghapus data ");
              }
            }}
            style={{
              background: "#e74c3c",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ya hapus
          </button>
          <button
            onClick={() => toast.dismiss(confirmToast)}
            style={{
              background: "#ccc",
              color: "#000",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            batal
          </button>
        </div>
      </div>,
      {
        position: "top-center",
        autoClose: false, // biar ga auto hilang
        closeOnClick: false,
        draggable: false,
      }
    );
  };

  const handleUpdate = (user) => {
    console.log("user", user);
    formik.setValues({
      ...user,
    });
  };

  console.log("data", data);

  const postData = (values) => {
    axios
      .post("https://crudcrud.com/api/75051e3e3cab43ea85973b7b8d931dd1/users", values)
      .then((res) => {
        alert("Berhasil");
        console.log("submit", values);
        getData();
      })
      .catch((err) => {
        alert("Belum berhasil");
        console.log("err", err);
      });
  };

  const updateData = (values) => {
    const { _id, ...py } = values;
    axios
      .put(`https://crudcrud.com/api/75051e3e3cab43ea85973b7b8d931dd1/users/${values._id}`, py)
      .then((res) => {
        console.log("res", res);
        getData();
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  // const hasil = useMemo(() => calculation(count), [count]);
  return (
    <div>
      <h1>hasil : {count}</h1>
      <button onClick={() => setCount(count + 1)}>tambah</button>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      {/* use case formik */}
      <div>
        <p>nama</p>
        <input name="nama" onChange={formik.handleChange} placeholder="masukan nama" />
        <p style={{ color: "red" }}>{formik.errors.nama}</p>

        <p>password</p>
        <input name="password" onChange={formik.handleChange} />
        <p style={{ color: "red" }}>{formik.errors.password}</p>

        <p>email</p>
        <input name="email" type="email" onChange={formik.handleChange} />
        <p style={{ color: "red" }}>{formik.errors.email}</p>

        <p>KK</p>
        <input name="kk" onChange={formik.handleChange} type="file" accept=".pdf, .png" />
        {/* jika ingin nambah dua kasi koma contoh , .png */}
        <p style={{ color: "red" }}>{formik.errors.kk}</p>
      </div>
      <button type="submit" onClick={formik.handleSubmit}>
        login
      </button>

      {/* daftar user */}
      <div>
        <h1>daftar user</h1>
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>nama</th>
                <th>email</th>
                <th>npwp</th>
                <th>aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user, index) => {
                return (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-200 ease-in-out px-4 py-3 border-b border-gray-200 text-gray-700">
                    <td>{user.nama}</td>
                    <td>{user.email}</td>
                    <td>{user.ktp}</td>
                    <td>
                      <button onClick={() => handleDelete(user)} className="bg-red-500 border-0 text-white">
                        Hapus
                      </button>
                      <button onClick={() => handleUpdate(user)} className="bg-blue-500 border-0 text-white">
                        Update
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* {data.map((user, index) => {
          return (
            <div>
              <p>Nama: {user.nama}</p>
              <p>Email: {user.email}</p>
              <p>KTP: {user.ktp}</p>
            </div>
          );
        })} */}
      </div>
    </div>
  );
};

export default Example;
