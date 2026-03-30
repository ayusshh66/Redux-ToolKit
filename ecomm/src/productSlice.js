
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'


// createthunk is used to calling api, here in argument "products" is just any name we wanna assign this api calling
//it has no realtions with the line number 10 (last line in function), in last line its for the array named as products in apikey
export const fetchProduct = createAsyncThunk('producsts', async() => {
    const respo = await fetch("https://dummyjson.com/products");
    const jsonRespo = await respo.json();
    return jsonRespo.products;
})

const initialState = {
    items : [],
    status : undefined,
    error : null
}

const productSlice = createSlice({
    name : "products",
    initialState,
    extraReducers : (builder) => {
        builder.addCase(fetchProduct.fulfilled,(state,action) => {
            state.status = "succeeded",
            state.items = action.payload
        })


    }

})

export default productSlice.reducer;