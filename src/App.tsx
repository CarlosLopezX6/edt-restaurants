//import { BrowserRouter } from "react-router"
import AppRouter from "./router/AppRouter"
import { Toaster } from "./components/ui/sonner"
import "leaflet/dist/leaflet.css"


const App = () => {
    return (
       <>
            <AppRouter />
            <Toaster richColors closeButton />
        </>
    )
}

export default App