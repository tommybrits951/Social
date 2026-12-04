import {useContext} from 'react'
import SocialContext from '../context/SocialContext'
import {Link} from 'react-router'
import {navClass} from './classes'
import profileIcon from "../assets/user-profile.png"
export default function TopNav() {
  const {user} = useContext(SocialContext)

  return (
    <header className={navClass.topNav}>
      <Link className='h-full p-2 hover:scale-95' to={`/profile/${user._id}`}>
        <img src={profileIcon}  className='h-full'/>
      </Link>      
    </header>
  )
}
