import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as yup from 'yup'
import classNames from 'classnames'
import { useRegisterMutation } from '../../redux/api/authApi'
import { toast } from 'react-toastify'

const Register = ({ toggle }) => {

    const [registerUser, { isError, error, isSuccess }] = useRegisterMutation()

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
            cpassword: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            email: yup.string().email("Please Enter Valid Email").required("Enter Email"),
            password: yup.string().required("Please Enter Password"),
            cpassword: yup.string().required("Please Enter Confirm Password").oneOf([yup.ref("password")]),
        }),
        onSubmit: (values, { resetForm }) => {
            resetForm()
            registerUser(values)
        }
    })


    const getClasses = (fieldName) => {
        return classNames({
            "form-control": true,
            "is-valid": formik.touched[fieldName] && !formik.errors[fieldName],
            "is-invalid": formik.touched[fieldName] && formik.errors[fieldName]
        })
    }


    useEffect(() => {
        if (isSuccess) {
            toast.success("User Register Success")
            toggle()
        }
    }, [isSuccess])


    useEffect(() => {
        if (isError) {
            toast.error(error)
        }
    }, [isError])




    return <>
        <div class="container">
            <div class="row">
                <div class="col-sm-6 offset-sm-3">
                    <div class="card">
                        <div class="card-header text-center text-2xl font-extralight font-serif ">Signup</div>
                        <form onSubmit={formik.handleSubmit}>
                            <div class="card-body">
                                <div>
                                    <label for="name" class="form-label">Enter Name</label>
                                    <input
                                        {...formik.getFieldProps("name")}
                                        className={getClasses("name")}
                                        type="text"
                                        id="name"
                                        placeholder="Enter your name"
                                    />
                                    <div class="valid-feedback">Looks good!</div>
                                    <div class="invalid-feedback">{formik.errors.name}</div>
                                </div>
                                <div class="mt-2">
                                    <label for="email" class="form-label">Enter Email</label>
                                    <input
                                        {...formik.getFieldProps("email")}
                                        className={getClasses("email")}
                                        type="text"
                                        id="email"
                                        placeholder="Enter Your Email"
                                    />
                                    <div class="valid-feedback">Looks good!</div>
                                    <div class="invalid-feedback">{formik.errors.email}</div>
                                </div>
                                <div class="mt-2">
                                    <label for="password" class="form-label">Password</label>
                                    <input
                                        type="text"
                                        {...formik.getFieldProps("password")}
                                        className={getClasses("password")}
                                        id="password"
                                        placeholder="********"
                                    />
                                    <div class="valid-feedback">Looks good!</div>
                                    <div class="invalid-feedback">{formik.errors.password}</div>
                                </div>
                                <div class="mt-2">
                                    <label for="cpassword" class="form-label"
                                    >Confirm Password</label
                                    >
                                    <input
                                        type="text"
                                        {...formik.getFieldProps("cpassword")}
                                        className={getClasses("cpassword")}
                                        id="cpassword"
                                        placeholder="********"
                                    />
                                    <div class="valid-feedback">Looks good!</div>
                                    <div class="invalid-feedback">
                                        {formik.errors.cpassword}
                                    </div>
                                </div>
                                <button type="submit" class="btn btn-primary w-100 mt-3">
                                    Signup
                                </button>
                                <p class="text-center mt-3">
                                    Already Have Account? <Link className='link-primary' onClick={toggle} >Login</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default Register