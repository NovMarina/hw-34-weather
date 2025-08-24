import {applyMiddleware, createStore} from "redux";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import {logger} from 'redux-logger';
import {thunk} from 'redux-thunk';
import {useDispatch, useSelector} from "react-redux";
import {weatherReducer} from "./weatherReducer";



export const store = createStore(weatherReducer,applyMiddleware(thunk, logger));

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type StoreType = typeof store;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();