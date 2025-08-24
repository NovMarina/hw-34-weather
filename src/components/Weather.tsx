import {useAppSelector} from "../redux/store.ts";

const Weather = () => {
    const data = useAppSelector((state) => state.data);
    const loading = useAppSelector((state) => state.loading);
    const error = useAppSelector((state) => state.error);

    if (loading) {
        return <div>LOADING...............</div>;
    }
    if (error) {
        return <div>{error}</div>;
    }
    if (data.message && !data.cityName) {
        return <p>{data.message}</p>;
    }

    return (
        <div>
            {data.cityName && (
                <div>
                    <h1>Weather in {data.cityName} ({data.country})</h1>
                    <p>Temperature: {data.temp}°C</p>
                    <p>Pressure: {data.pressure} hPa</p>
                    <p>Sunset: {new Date(data.sunset * 1000).toTimeString()}</p>
                </div>
            )}
            {data.message && <p>{data.message}</p>}
        </div>
    );
};

export default Weather;

