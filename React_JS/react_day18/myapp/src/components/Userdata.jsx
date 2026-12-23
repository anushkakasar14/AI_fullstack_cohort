
import { useEffect, useState } from 'react'
import axios from 'axios'

const Userdata = () => {

    // State management
    const [data, setData] = useState([])

    

    const fetchUser = async () => {

        try {
            const result = await axios.get('http://localhost:3000/employees')

            console.log(result.data)

            // Update state
            setData(result.data)

            console.log("Data fetched successfully")

        } catch (err) {
            console.log("Data failed to fetch")
            console.log(err)
        }
    }

    // Fetch API data
    useEffect(() => {
        fetchUser()
    }, [])

    return (
        <>
            <h1>Employee Records</h1>

            <h3>Total Employees: {data.length}</h3>

            {data.length === 0 ? (
                <p>No employee records found</p>
            ) : (

                data.map((val) => (
                    <div key={val.id}>

                        <h2>{val.name}</h2>

                        <p>ID: {val.id}</p>

                        <p>Age: {val.age}</p>

                        <p>Gender: {val.gender}</p>

                        <p>Department: {val.department}</p>

                        <p>Designation: {val.designation}</p>

                        <p>Email: {val.email}</p>

                        <p>Phone: {val.phone}</p>

                        <p>City: {val.city}</p>

                        <p>Salary: {val.salary}</p>

                        <p>Joining Date: {val.joiningDate}</p>

                        <p>Status: {val.status}</p>

                        <hr />

                    </div>
                ))

            )}

        </>
    )
}

export default Userdata
