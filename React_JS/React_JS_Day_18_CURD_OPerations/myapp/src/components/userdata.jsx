import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { NavLink } from 'react-router-dom';

const Userdata = () => {


    // state managment
    const [data, setData] = useState([])

    console.log(data)


   

    const Fetchdata = async () => {

        // error handling
        try {
            // if success
            const result = await axios.get('http://localhost:3000/employees')
            console.log(result)

            console.log(result.data)

            //update state
            setData(result.data)

            console.log("Data fetched Successsfully.....")


        } catch (err) {
            // if failure
            console.log("Data faild to fetched,,,,,,")
            console.log(err)
        }

    }

     useEffect(() => {
        Fetchdata()
    }, [])


    const DeleteEmployee = async (id) => {

        try {


            alert("hello deleted..." + id)

            const res=await axios.delete(`http://localhost:3000/employees/${id}`)
            console.log(res)

            // filter method():
            const result = data.filter(val => val.id !== id)
            setData(result)


            toast("Deleted Successfully.....")

        } catch (err) {
            toast("Faild to delete")
            console.log(err)
        }

    }
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Employee Records
                    </h1>
                    <span
                        className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200"
                        aria-live="polite"
                    >
                        {data.length} {data.length === 1 ? 'employee' : 'employees'}
                    </span>
                </header>

                {data.length === 0 ? (
                    <p className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                        No employee records to show.
                    </p>
                ) : (
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {data.map((val) => (
                            <li
                                key={val.id}
                                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold uppercase text-white"
                                        aria-hidden="true"
                                    >
                                        {(val.firstName?.[0] ?? '')}{(val.lastName?.[0] ?? '')}
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="truncate text-base font-semibold text-slate-900">
                                            {val.firstName} {val.lastName}
                                        </h2>
                                        <p className="truncate text-sm text-slate-500">{val.designation}</p>
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                                        {val.department}
                                    </span>
                                    <span className="rounded-full px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-300">
                                        ID {val.employeeId}
                                    </span>
                                </div>

                                <dl className="mt-5 divide-y divide-slate-100 text-sm">
                                    <div className="flex justify-between gap-4 py-2">
                                        <dt className="text-slate-500">Email</dt>
                                        <dd className="min-w-0 truncate">
                                            <a
                                                href={`mailto:${val.email}`}
                                                className="text-indigo-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                                            >
                                                {val.email}
                                            </a>
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-4 py-2">
                                        <dt className="text-slate-500">Location</dt>
                                        <dd className="text-slate-900">{val.location}</dd>
                                    </div>
                                    <div className="flex justify-between gap-4 py-2">
                                        <dt className="text-slate-500">Salary</dt>
                                        <dd className="font-semibold text-slate-900 tabular-nums">
                                            {typeof val.salary === 'number'
                                                ? val.salary.toLocaleString()
                                                : val.salary}
                                        </dd>
                                    </div>
                                </dl>

                                <div className="mt-5 flex gap-3">
                                    
                                    <button
                                        type="button"
                                        aria-label="Edit employee"
                                        title="Edit"
                                    
                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                                            <path d="M12 20h9" />
                                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                        </svg>
                                    </button>
                                    

                                    <button
                                        aria-label="Delete employee"
                                        title="Delete"
                                        type='button'
                                        onClick={() => DeleteEmployee(val.id)}

                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true" >
                                            <polyline points="3 6 5 6 21 6" />
                                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                            <path d="M10 11v6M14 11v6" />
                                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                        </svg>
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <ToastContainer />
        </main>
    )
}

export default Userdata