import { useFormik } from "formik";
import * as Yup from "yup";

export const validationSchema = Yup.object({
  nama: Yup.string().required("nama wajib diisi"),
  password: Yup.string().required("password wajib diisi"),
  email: Yup.string().required("email wajib diisi"),
  kk: Yup.string().required("kk wajib diisi"),
});

// const formik =useFormik({

// })
