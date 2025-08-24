import type {AppDispatch} from "./store.ts";
import type {WeatherData} from "../utils/typesWeather";

export const WEATHER_LOADING = 'WEATHER_LOADING';
export const WEATHER_SUCCESS = 'WEATHER_SUCCESS';
export const WEATHER_ERROR = 'WEATHER_ERROR';
export type WeatherAction =
    | { type: typeof WEATHER_LOADING }
    | { type: typeof WEATHER_SUCCESS; payload: WeatherData }
    | { type: typeof WEATHER_ERROR; payload: string };


export const weatherLoadingAction = (): WeatherAction => ({
    type: WEATHER_LOADING
});

export const weatherSuccessAction = (data: WeatherData): WeatherAction => ({
    type: WEATHER_SUCCESS,
    payload: data
});

export const weatherErrorAction = (message: string): WeatherAction => ({
    type: WEATHER_ERROR,
    payload: message
});

export const getWeatherAction = (city: string) => {
    return (dispatch: AppDispatch) => {
        dispatch(weatherLoadingAction());

        const API_key = "202e6b9ce38004ad6e2dd5e7ffbab798";

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_key}`)
            .then(response => {
                if (!response.ok) throw new Error("City not found");
                return response.json();
            })
            .then(data => {
                const weatherData: WeatherData = {
                    cityName: data.name,
                    country: data.sys.country,
                    pressure: data.main.pressure,
                    sunset: data.sys.sunset,
                    temp: data.main.temp,
                    message: ""
                };
                dispatch(weatherSuccessAction(weatherData));
            })
            .catch(e => {
                dispatch(weatherErrorAction("ERROR: " + e.message));
            });
    };
};