import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router";
import AppLayout from "@/layout/AppLayout";
const RestaurantsPage = lazy(() => import("@/pages/RestaurantsPage"));
const MapPage = lazy(() => import("@/pages/MapPage"));


const AppRouter = () => {
    return (
        <Routes>
            <Route>
                <Route element={<AppLayout />}>
                    <Route path="/" element={
                            <Suspense fallback={ <div className="mt-4 flex items-center justify-center">Loading Page...</div> }>
                                <RestaurantsPage />
                            </Suspense>
                        }
                    />
                    <Route path="/recommendations" element={
                            <Suspense fallback={ <div className="mt-4 flex items-center justify-center">Loading Page...</div> }>
                                <MapPage />
                            </Suspense>
                        } 
                    />
                    <Route path="/*" element={<Navigate to="/" replace />} />
                </Route>
            </Route>
        </Routes>
    )
}

export default AppRouter;