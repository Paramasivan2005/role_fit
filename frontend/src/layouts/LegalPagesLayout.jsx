import React , {Suspense} from 'react'
import Navbar from '../components/Navbars/Navbar'
import PageSkeleton from '../components/SkeletonPage/PageSkeleton'
import { Outlet } from 'react-router-dom'


const LegalPagesLayout = () => {
  return (
    <div>
        <Navbar />
        <main className='pt-18'>
            <Suspense fallback={<PageSkeleton />}>
                <Outlet />
            </Suspense>
        </main>
    </div>
  )
}

export default LegalPagesLayout