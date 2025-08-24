import './App.css'
import Weather from "./components/Weather.tsx";
import Form from "./components/Form.tsx";
import {useAppDispatch} from "./redux/store.ts";
import {useEffect} from "react";
import {getWeatherAction} from "./redux/weatherActions.ts";

function App() {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(getWeatherAction('Haifa'));
    }, [dispatch]);

    return (
        <>
            <div>
                <h2>The best application for getting weather</h2>
            </div>
            <Form/>
            <Weather/>
        </>
    );

}

export default App
