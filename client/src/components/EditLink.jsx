import {Link} from 'react-router'
import editIcon from '../assets/edit.png'
export default function EditLink({endpoint}) {
    
    return (
    <Link to={endpoint} className='absolute h-10 w-10 right-0 top-3/4 bg-lime-500 rounded-full p-0'>
      <img src={editIcon} className='relative w-full p-2 rounded-full' />
    </Link>
  ) 
}
