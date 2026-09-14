import React, { Suspense } from 'react'
import AuthSidebar from "../components/Navbars/AuthSidebar"
import PageSkeleton from "../components/SkeletonPage/PageSkeleton"
import { Outlet } from "react-router-dom"
import MobileBottomNav from '../components/Navbars/MobileBottomNav'

const DashboardLayout = () => {
  return (
    <div>
        <AuthSidebar />

        <main className='pt-18'>
            <Suspense fallback={<PageSkeleton />}>
                <Outlet />
            </Suspense>
        </main>

        <MobileBottomNav />
    </div>
  )
}

export default DashboardLayout