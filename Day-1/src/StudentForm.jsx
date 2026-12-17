
import React, { useState } from 'react'

const StudentForm = () => {

  const [formdata, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    city: ""
  })

  const [students, setStudents] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setStudents([...students, formdata]);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      city: ""
    });
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formdata,
      [name]: value
    })
  }

  return (
    <>
      <div>
        <h1>Student Registration Form</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={formdata.name}
            onChange={handleChange}
          />

          <br /><br />

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formdata.email}
            onChange={handleChange}
          />

          <br /><br />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone"
            value={formdata.phone}
            onChange={handleChange}
          />

          <br /><br />

          <select
            name="course"
            value={formdata.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option value="React">React</option>
            <option value="NodeJS">NodeJS</option>
            <option value="HTML">HTML</option>
            <option value="Java">Java</option>
          </select>

          <br /><br />

          <button type="submit">
            Submit
          </button>

        </form>
      </div>

      <div>
        {students.map((student, index) => (
          <div key={index}>
            <h3>Student {index + 1}</h3>
            <p>Name: why {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
            <p>Course: {student.course}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default StudentForm
