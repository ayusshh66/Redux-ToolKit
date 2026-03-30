import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './Slice'
import Product from "../../../reduxToolKit/src/Product";
import productReducer from '../productSlice'

const store =  configureStore({
    reducer : {
        cart : cartReducer,
        Products : productReducer
    }
})

export default store;