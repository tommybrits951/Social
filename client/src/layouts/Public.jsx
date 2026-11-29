import {useContext} from 'react'
import SocialContext from '../context/SocialContext'
import {Outlet, Navigate} from 'react-router'

export default function Public() {
  const {auth} = useContext(SocialContext)

  if (auth && auth !== null) {
    return <Navigate to="/" />
  }
  
    return <Outlet />
}
