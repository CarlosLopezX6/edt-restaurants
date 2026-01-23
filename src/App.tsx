//import { BrowserRouter } from "react-router"
import AppRouter from "./router/AppRouter"
import { Toaster } from "./components/ui/sonner"
import "leaflet/dist/leaflet.css"
import { HashRouter } from "react-router"


const App = () => {
    return (
       <HashRouter>
            <AppRouter />
            <Toaster richColors closeButton />
        </HashRouter>
    )
}

export default App