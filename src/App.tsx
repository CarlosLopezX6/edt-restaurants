import { BrowserRouter } from "react-router"
import AppRouter from "./router/AppRouter"
import { Toaster } from "./components/ui/sonner"
import "leaflet/dist/leaflet.css"


const App = () => {
    return (
       <BrowserRouter>
            <AppRouter />
            <Toaster richColors closeButton />
        </BrowserRouter>
    )
}

export default App