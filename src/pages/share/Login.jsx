import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as yup from 'yup'
import classNames from 'classnames'
import { useLoginMutation } from '../../redux/api/authApi'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

const Login = ({ toggle }) => {

    const [loginUser, { isError, isSuccess, error }] = useLoginMutation()
    const navigate = useNavigate()
    const { user } = useSelector(state => state.auth)

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().email("Please Enter Valid Email").required("Enter Email"),
            password: yup.string().required("Enter Password"),
        }),
        onSubmit: (values, { resetForm }) => {
            resetForm()
            loginUser(values)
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
        if (user) {
            if (user.role === "admin") {
                navigate("/admin")
            } else if (user.role === "user") {
                navigate("/user")
            }
        }
    }, [user])


    useEffect(() => {
        if (isSuccess) {
            toast.success("Login Success")
        } else if (isError) {
            toast.error(error)
        }
    }, [isSuccess, isError])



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
                        <div class="card-header text-center font-serif text-2xl font-extralight">Login</div>
                        <form onSubmit={formik.handleSubmit}>
                            <div class="card-body">
                                <div>
                                    <label for="email" class="form-label">Enter Email</label>
                                    <input
                                        {...formik.getFieldProps("email")}
                                        type="text"
                                        class={getClasses("email")}
                                        id="email"
                                        placeholder="Enter Your Email"
                                    />
                                    <div class="valid-feedback">Looks good!</div>
                                    <div class="invalid-feedback">{formik.errors.email}</div>
                                </div>
                                <div class="mt-2">
                                    <label for="password" class="form-label">Password</label>
                                    <input
                                        {...formik.getFieldProps("password")}
                                        type="password"
                                        class={getClasses("password")}
                                        id="password"
                                        placeholder="********"
                                    />
                                    <div class="valid-feedback">Looks good!</div>
                                    <div class="invalid-feedback">{formik.errors.password}</div>
                                </div>
                                <button type="submit" class="btn btn-primary w-100 mt-3">
                                    Login
                                </button>
                                <p class="text-center mt-3">
                                    Dont Have Account? <Link className='link-primary' onClick={toggle} >Create Account</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default Login