import { Link } from 'react-router-dom'
import { ChefHat } from 'lucide-react'
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/react'

const Navbar = () => {
  return (
    <div>
      <div className='flex flex-row gap-4 h-16 px-3 py-3 bg-white justify-between '>
      <div className='flex flex-row gap-4 '>
        <ChefHat size={30} color="black" />
        <h1 className='text-green-800 text-xl font-bold'>SMART RECIPE SELECTOR</h1>
      </div>
      <div className='gap-15 flex flex-row items-center justify-center text-green-800'>
        <Link to='/' className='text-xl font-semibold'>Home</Link>
        <Link to='/fav' className='text-xl font-semibold'>Fav</Link>
        <Link to='/settings' className='text-xl font-semibold'>Settings</Link>
        <Show when="signed-out">
          <SignInButton mode="modal" />
          <SignUpButton mode="modal" />
        </Show>
        <Show when="signed-in">
          <Link to='/account'>
            <UserButton />
          </Link>
        </Show>
      </div>
    </div>

    </div>
    
  )
}

export default Navbar