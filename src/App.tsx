import { BrowserRouter } from "react-router"
import AppRouter from "./router/AppRouter"
import "leaflet/dist/leaflet.css"

const App = () => {
    return (
       <BrowserRouter>
            <AppRouter />
            {/* <Toaster richColors closeButton /> */}
            {/* <AppFullLoader /> */}
        </BrowserRouter>
    )
}

export default App