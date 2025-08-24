import {WEATHER_ERROR, WEATHER_LOADING, WEATHER_SUCCESS, type WeatherAction} from "../redux/weatherActions.ts";
import type {WeatherData} from "../utils/typesWeather";

export type WeatherState = {
    data: WeatherData;
    loading: boolean;
    error: string | null;
}

const initialState: WeatherState = {
    data: {
        temp: 0,
        pressure: 0,
        sunset: 0,
        country: '',
        cityName: '',
        message: "Enter new city name to get weather"
    },
    loading: false,
    error: null
};

export const weatherReducer = (state = initialState, action: WeatherAction): WeatherState => {
    switch (action.type) {
        case WEATHER_LOADING:
            return {
                ...state,
                loading: true,
                error: null
            };

        case WEATHER_SUCCESS:
            return {
                ...state,
                loading: false,
                data: action.payload,
                error: null
            };

        case WEATHER_ERROR:
            return {
                ...state,
                loading: false,
                error: action.payload,
                data: {
                    ...initialState.data,
                    message: action.payload
                }
            };

        default:
            return state;
    }
};
