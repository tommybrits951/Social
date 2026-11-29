import {useState, useContext} from 'react'
import {useNavigate, Link} from 'react-router'
import axios from '../utils/axios'
import SocialContext from '../context/SocialContext'
import {formClass} from '../components/classes'

const initForm = {
    email: "",
    password: ""
}

export default function Login() {
  const [formData, setFormData] = useState(initForm)
  const {setAuth} = useContext(SocialContext)
  function change(e) {
    const {name, value} = e.target
    setFormData({...formData, [name]: value})
  }

  async function submit(e) {
    e.preventDefault()
    const pkg = new FormData()
    pkg.append("email", formData.email) 
    pkg.append("password", formData.password) 
    await axios.post("/users/login", pkg)
    .then(res => {
      console.log(res.data)
      setAuth(res.data)
    })
    .catch(err => console.log(err))
  }
  
    return (
    <div className={formClass.container}>
      <h2 className={formClass.title}>Sign In</h2>
      <form onSubmit={submit} className={formClass.form} encType='multipart/form-data'>
      <label className={formClass.label}>
        Email
        <br />
        <input className={formClass.input} type="email" name='email' value={formData.email} onChange={change} placeholder='john@joe.com' required />
      </label>
      <br />
      <label className={formClass.label}>
        Password
        <br />
        <input className={formClass.input} type="password" name='password' value={formData.password} onChange={change} placeholder='*****' required />
      </label>
      <br />
      <div className={formClass.btnCont}>
        <Link className={formClass.link} to={'/public/register'}>New user? Sign up here.</Link>
        <button className={formClass.btn}>Submit</button>
      </div>
      </form>
    </div>
  )
}
