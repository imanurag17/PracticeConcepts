import { useState, useRef } from "react"

export default function Form() {
  const [enteredValue, setEnteredValue] = useState()
  const [error, setError] = useState({
    email: false,
    password: false,
  })


  function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const values = Object.fromEntries(formData.entries());
    setEnteredValue(values)
    console.log(values);

  }

  function handleInputLeave(name, value) {
    let errorMessage = false
    
    if (name === 'email') {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      errorMessage = !regex.test(value) & value.length > 0
    }
    if (name === "password" ) {
      errorMessage = value.length > 0 & value.length < 6
    }
    setError(prevValue => {
      return {
        ...prevValue,
        [name] : errorMessage
      }
    })
  }

  function handleChange(e) {
    const name = e.target.name
    setError(prevValue => {
      if (name === 'email') {
        return {
          ...prevValue,
          email: false
        }
      } else if (name === 'password') {
        return {
          ...prevValue,
          password: false
        }
      } else return error;
    })
    // setEnteredValue(prevValue => {
    //   return {
    //     ...prevValue,
    //     [e.target.name]: e.target.value
    //   }
    // }
    // )
  }
  console.log('enteredValue =>', enteredValue);

  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="">Name</label>
          <input type="text" name="name" onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="">Email</label>
          <input
            type="email"
            name="email"
            onBlur={(e) => handleInputLeave(e.target.name, e.target.value)}
            onChange={handleChange} />
          {error.email && <p>Email is invalid</p>}
        </div>
        <div>
          <label htmlFor="">Password</label>
          <input
            type="text"
            name="password"
            onBlur={(e) => handleInputLeave(e.target.name, e.target.value)}
            minLength={6}
            onChange={handleChange} />
          {error.password && <p>Your Password is small</p>}
        </div>
        <div>
          <button type="submit">Login</button>
        </div>
      </form>
    </>
  )
}