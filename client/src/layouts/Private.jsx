import { useContext } from 'react'
import {Outlet, Navigate} from 'react-router'
import SocialContext from '../context/SocialContext'
import TopNav from '../components/TopNav'

export default function Private() {
    const {auth} = useContext(SocialContext)
  
    if (!auth || auth === null) {
        return <Navigate to="/public/login" />
    }
    return(
        <>
        <TopNav />
        <Outlet />
        </>
    ) 
        
}
