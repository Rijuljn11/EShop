import React, { useEffect, useState } from "react";
import axios from "axios";
import * as Yup from "yup";
import { useFormik } from "formik";
import styles from "./style.module.css";

const RegistrationPage = () => {

    const initialValues = {
        firstName: "",
        email: "",
        mobile: "",
        password: "",
    };

    const onSubmit = (values) => {
        console.log(values);
    };

    const validationSchema = Yup.object({
        firstName: Yup.string().required("first name is required"),
        email: Yup.string().email("invalid email address").required("email is required"),
        mobile: Yup.string().matches(/^\d{10}$/, "invalid mobile number").required("mobile is required"),
        password: Yup.string().min(6, "password must be atleast 6 characters").required("password is required"),

    });

    const formik = useFormik({
        initialValues,
        onSubmit,
        validationSchema,
        validateOnMount: true,
    });



    return (
        <div className="container">
            <div className={styles.wrapper}>
                <h2> Register </h2>
                <hr />
                <form onSubmit={formik.handleSubmit}>
                    <div className="form-group">
                        <label htmlFor=""> First Name</label>
                        <input
                            type="text" className={formik.errors.firstName && formik.touched.firstName ? "form-control is-invalid" : "form-control"}
                            name="firstname"
                            value={formik.values.firstName}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.firstName && formik.errors.firstName ? (
                            <span className="text-danger"> {formik.errors.firstName} </span>
                        ) : null}

                    </div>


                    <div className="form-group">


                        <label htmlFor=""> Email</label>
                        <input
                            type="email" className={formik.errors.email && formik.touched.email ? "form-control is-invalid" : "form-control"}
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.email && formik.errors.email ? (
                            <span className="text-danger"> {formik.errors.email} </span>
                        ) : null}

                    </div>

                    <div className="form-group">
                      <label htmlFor=""> Mobile</label>
                        <input
                            type="text" className={formik.errors.mobile && formik.touched.mobile ? "form-control is-invalid" : "form-control"}
                            name="Mobile"
                            value={formik.values.mobile}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.mobile && formik.errors.mobile ? (
                            <span className="text-danger"> {formik.errors.mobile} </span>
                        ) : null}

                    </div>


                    <div className="form-group">


                      <label htmlFor=""> Password</label>
                        <input
                            type="password" className={formik.errors.password && formik.touched.password ? "form-control is-invalid" : "form-control"}
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlue}
                        />
                        {formik.touched.password && formik.errors.password ? (
                            <span className="text-danger"> {formik.errors.password} </span>
                        ) : null}

                    </div>




                    





                    <input
                        type="submit"
                        value="Register"
                        className="btn btn-primary btn-block"
                        disabled={!formik.isValid}
                    />

                </form>
            </div >
        </div >
    )
}
export default RegistrationPage;