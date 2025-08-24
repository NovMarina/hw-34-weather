export type WeatherData = {
    temp: number,
    pressure: number,
    sunset: number,
    country: string,
    cityName: string,
    message: string
}

export type WeatherDataRec = Record<string, string | number>
