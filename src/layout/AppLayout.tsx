import { Navbar } from "@/components/appUI/Navbar"
import { Outlet } from "react-router"
import { Footer } from "@/components/appUI/Footer"


const AppLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
      
            <Navbar />

                <main className="flex-1 px-4 md:px-36">
                    <Outlet />
                </main>

            <Footer />

        </div>
    )
}

export default AppLayout