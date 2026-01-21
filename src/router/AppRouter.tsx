import { Navigate, Route, Routes } from "react-router";
import AppLayout from "@/layout/AppLayout";
import RestaurantsPage from "@/pages/RestaurantsPage";
import MapPage from "@/pages/MapPage";


const AppRouter = () => {
    return (
        <Routes>
            <Route>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<RestaurantsPage />} />
                    <Route path="/recommendations" element={<MapPage />} />
                    <Route path="/*" element={<Navigate to="/" replace />} />
                </Route>
            </Route>
        </Routes>
    )
}

export default AppRouter;