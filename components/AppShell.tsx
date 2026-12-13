'use client'
import { usePathname } from 'next/navigation'
import React, { ReactNode } from 'react'

const AppShell = ({children}:{children:React.ReactNode}) => {

    const pathName=usePathname()
  const isFullScreenRoute=pathName?.startsWith('/workspace/') || pathName?.startsWith('/shared/')

if(isFullScreenRoute){
    return <>{children}</>
}

  return (
    <div>
      
    </div>
  )
}

export default AppShell
  