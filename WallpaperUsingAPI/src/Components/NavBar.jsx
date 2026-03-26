
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className="bg-(--c2) flex justify-between items-center py-6 px-10">
        <Link to={'/'} className="text-(--c4) text-2xl font-medium">MediaSearch</Link>
        <div className="flex gap-5 items-center">
          <Link className="text-base active:scale-95 font-medium bg-(--c4) text-(--c1) px-3 py-1 rounded" to={'/'}>Search</Link>
          <Link className="text-base active:scale-95 font-medium bg-(--c4) text-(--c1) px-3 py-1 rounded" to={'/collection'}>Collection</Link>
        </div>
      </div>
  )
}

export default NavBar