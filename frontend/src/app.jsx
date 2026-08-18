import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Objects from "./pages/Object";


export default function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Objects />}
            />

            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>

    );

}