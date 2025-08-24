import {useAppDispatch} from "../redux/store.ts";
import {getWeatherAction} from "../redux/weatherActions.ts";


const Form: React.FC = () => {
    const dispatch = useAppDispatch();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const city = formData.get('city') as string;

        if (city.trim())
            dispatch(getWeatherAction(city.trim()));
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    required
                />
                <button type="submit">Get weather</button>
            </form>
        </div>
    );
};

export default Form;