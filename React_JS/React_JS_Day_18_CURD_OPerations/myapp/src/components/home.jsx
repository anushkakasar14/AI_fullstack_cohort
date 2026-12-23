
import axios from 'axios'
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

import {ToastContainer, toast} from 'react-toastify';

import { useNavigate } from 'react-router-dom';


const Home = () => {


    // 
    const nav=useNavigate()


    // 2 defined initial state
    const [data, setData] = useState({ employeeId: '', firstName: '', lastName: '', email: '', department: '', designation: '', salary: '', location: '' })
    console.log(data)



    // 4 defined function and accesss form data
    const dataHandler = (e) => {

        console.log(e)

        // console.log(e.target)

        console.log(e.target.value)
        console.log(e.target.name)


        // set above fetched data inside state i.e update state
        setData({ ...data, [e.target.name]: e.target.value })



        // alert("called.......")
    }




    // form handling and post data
    const RegisterUser = async (e) => {

        try {
            // it prevents by default behavior of browser
            // i.e it will not reload browser when we submit our form
            e.preventDefault()

            if(data.firstName=='' || data.lastName=='' || data.email=='' || data.location=='' || data.salary=='' || data.designation=='' || data.department=='' || data.employeeId=='')
            {
                return toast("Fill out all required fields....")
            }

            console.log(data)


            await axios.post('http://localhost:3000/employees',data)

            toast("Employee Registration Done........")
            console.log("Data Inseretd Successfullly......")




            // clear the form

            setData({ employeeId: '', firstName: '', lastName: '', email: '', department: '',location:'',salary:''})



            // redirect to userdata page
            // nav('/userdata')
        

        }


        catch (err) {

            // alert("Faild to register....Server Error")
            toast("Faild to register....Server Error")

            console.log("Faild to register.....Internal error")
        }

    }

    // console.log(data)

    const inputClass =
        'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

    const labelClass =
        'mb-1.5 block text-sm font-medium text-slate-700'

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10">
            <section className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">

                <div className="mb-7 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            Employee Registration
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Enter employee details to create a new record.
                        </p>
                    </div>

                    <NavLink
                        to="/userdata"
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                        View Employees
                    </NavLink>
                </div>

                {/* 1 */}
                <form onSubmit={(e) => RegisterUser(e)}>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div>
                            <label className={labelClass}>Employee ID</label>
                            <input
                                type="text"
                                name="employeeId"
                                id='employeeId'

                                placeholder="EMP001"
                                value={data.employeeId}
                                onChange={(e) => dataHandler(e)}
                                className={inputClass}
                               
                            />
                        </div>

                        <div>
                            <label className={labelClass}>First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={data.firstName}
                                onChange={(e) => dataHandler(e)}
                                placeholder="Enter first name"
                                className={inputClass}
                              
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={data.lastName}
                                onChange={(e) => dataHandler(e)}
                                placeholder="Enter last name"
                                className={inputClass}
                              
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => dataHandler(e)}
                                placeholder="example@email.com"
                                className={inputClass}
                            
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Department</label>
                            <input
                                type="text"
                                name="department"
                                onChange={(e) => dataHandler(e)}
                                value={data.department}
                                placeholder="e.g. IT"
                                className={inputClass}
                             
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Designation</label>
                            <input
                                type="text"
                                name="designation"
                                value={data.designation}
                                onChange={(e) => dataHandler(e)}
                                placeholder="e.g. Software Engineer"
                                className={inputClass}
                              
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Location</label>
                            <input
                                type="text"
                                name="location"
                                onChange={(e) => dataHandler(e)}
                                value={data.location}
                                placeholder="e.g. Pune"
                                className={inputClass}
                                
                            />
                        </div>



                        <div>
                            <label className={labelClass}>Salary</label>
                            <input
                                type="number"
                                name="salary"
                                value={data.salary}
                                placeholder="Enter salary"
                                onChange={(e) => dataHandler(e)}
                                min="0"
                                className={inputClass}
                                
                            />
                        </div>

                    </div>

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button
                            type="reset"
                            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Reset
                        </button>

                        <button
                            type="submit"
                            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Register Employee
                        </button>
                    </div>
                </form>
            </section>

            <ToastContainer/>
        </main>
    )
}

export default Home
