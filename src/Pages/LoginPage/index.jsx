import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";
import * as Yup from "yup";
import { useFormik } from "formik";

const LoginPage =() =>{
      const initialValues = {
            email: "",
            password: "",
        };
    
        const onSubmit = (values) => {
            console.log(values);
        };
    
        const validationSchema = Yup.object({
        
            email: Yup.string().email("invalid email address").required("email is required"),
          
            password: Yup.string().min(6, "password must be atleast 6 characters").required("password is required"),
    
        });
    
        const formik = useFormik({
            initialValues,
            onSubmit,
            validationSchema,
            validateOnMount: true,
        });



    return (
        <div className="container d-flex justify-content-center">
       
                <form className="mt-5" onSubmit={formik.handleSubmit}>
                    <div className="form-group">
                    <label>Email</label> <br />
                    <input 
                    placeholder="enter email"
                    className={formik.errors.email && formik.touched.email ? "form-control is-invalid" : "form-control"}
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
                    <label> password</label> <br />
                    <input  
                           className={formik.errors.password && formik.touched.password ? "form-control is-invalid" : "form-control"}
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.password && formik.errors.password ? (
                            <span className="text-danger"> {formik.errors.password} </span>
                        ) : null}
                    </div>
                    <div className="form-group">
                        <Link to="/register" style={{color: "blue"}}> New user</Link> <br />
                          <input
                        type="submit"
                        value="Login"
                        className="btn btn-primary btn-block"
                        disabled={!formik.isValid}
                    />


                    </div>
                    
                </form>
          
      
        </div>
       
           
        
       
    )
}
export default LoginPage;