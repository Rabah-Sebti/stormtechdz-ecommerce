import { createSlice } from "@reduxjs/toolkit";
import { sum, uniqBy } from "lodash";
import axios from "../../utils/axios";
// import { debounce } from "lodash";
// utils

// ----------------------------------------------------------------------

const initialState = {
  isLoading: false,
  error: null,
  productsTotalData: 0,
  product: null,
  categories: [],
  brands: [],
  prices: null,
  offers: null,
  checkout: {
    activeStep: 0,
    products: [],
    subtotalProducts: 0,
    subtotal: 0,
    totalProducts: 0,
    total: 0,
    discountProducts: 0,
    shipping: 0,
    billing: null,
    totalItems: 0,
  },
  productOptions: {},
};

const slice = createSlice({
  name: "product",
  initialState,
  reducers: {
    // START LOADING
    startLoading(state) {
      state.isLoading = true;
    },

    // HAS ERROR
    hasError(state, action) {
      state.isLoading = false;
      state.error = action.payload;
    },
    getCart(state, action) {
      const { products } = action.payload;

      const totalItemsProducts = sum(
        products.map((product) => product.quantity)
      );
      const subtotalProducts = sum(
        products.map((product) => product.price * product.quantity)
      );
      const subtotal = subtotalProducts;
      state.checkout.totalItems = totalItemsProducts;
      state.checkout.subtotalProducts = subtotalProducts;
      state.checkout.products = products;

      state.checkout.discountProducts = state.checkout.discount || 0;

      state.checkout.shipping = state.checkout.shipping || 0;
      state.checkout.billing = state.checkout.billing || null;
      state.checkout.subtotal = subtotal;
      state.checkout.total = subtotal - state.checkout.discount;
    },
    addProductToCart(state, action) {
      const newProduct = action.payload;
      const isEmptyCart = !state.checkout.products.length;

      if (isEmptyCart) {
        state.checkout.products = [...state.checkout.products, newProduct];
      } else {
        state.checkout.products = state.checkout.products.map((product) => {
          const isExisted = product.id === newProduct.id;

          if (isExisted) {
            return {
              ...product,
              quantity: product.quantity + 1,
            };
          }
          return product;
        });
      }
      state.checkout.products = uniqBy(
        [...state.checkout.products, newProduct],
        "id"
      );
      const totalItemsProducts = sum(
        state.checkout.products.map((product) => product.quantity)
      );
      state.checkout.totalItems = totalItemsProducts;
    },
    deleteCart(state, action) {
      const updateCart = state.checkout.products.filter(
        (product) => product.id !== action.payload
      );

      state.checkout.products = updateCart;
      const totalItemsProducts = sum(
        state.checkout.products.map((product) => product.quantity)
      );
      state.checkout.totalItems = totalItemsProducts;
    },

    increaseQuantity(state, action) {
      const productId = action.payload;

      const updateCart = state.checkout.products.map((product) => {
        if (product.id === productId) {
          return {
            ...product,
            quantity: product.quantity + 1,
          };
        }
        return product;
      });

      state.checkout.products = updateCart;
    },
    decreaseQuantity(state, action) {
      const productId = action.payload;
      const updateCart = state.checkout.products.map((product) => {
        if (product.id === productId) {
          return {
            ...product,
            quantity: product.quantity - 1,
          };
        }
        return product;
      });

      state.checkout.products = updateCart;
    },
    geProductsDataSuccess(state, action) {
      state.isLoading = false;
      state.productsTotalData = action.payload.recordsTotal;
    },
    checkoutProductsSuccess(state, action) {
      state.isLoading = false;
      state.postCheckoutData = action.payload;

      state.checkout.totalItems = 0;
      state.checkout.subtotal = 0;
      state.checkout.subtotalProducts = 0;
      state.checkout.discountProducts = 0;

      state.checkout.products = [];
    },
    getCategoriesDataSuccess(state, action) {
      state.isLoading = false;
      state.categories = action.payload;
    },
    getBrandsDataSuccess(state, action) {
      state.isLoading = false;
      state.brands = action.payload;
    },
    createProductOptions(state, action) {
      state.productOptions = action.payload;
    },
    getProductsFiltersSuccess(state, action) {
      state.isLoading = false;
      state.categories = action.payload.categories;
      state.brands = action.payload.brands;
      state.prices = action.payload.prices;
      state.offers = action.payload.offers;
    },
  },
});

// Reducer
export default slice.reducer;

// Actions
export const {
  getCart,
  deleteCart,
  increaseQuantity,
  decreaseQuantity,
  addProductToCart,
  createProductOptions,
} = slice.actions;

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
export function getFiltredProducts(setProducts, params) {
  return async (dispatch) => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`/products`, {
        headers: {
          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
        params,
      });
      setProducts(response.data.data);
      dispatch(slice.actions.geProductsDataSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
//
export function getProducts(setProducts, params) {
  return async (dispatch) => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`/products`, {
        headers: {
          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
        params,
      });
      setProducts((prev) => [...prev, ...response.data.data]);
      dispatch(slice.actions.geProductsDataSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
//
export function postCheckoutProducts(data) {
  return async (dispatch) => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.post(`/order/store`, data, {
        headers: {
          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
      });
      if (response.status === 200) {
        dispatch(slice.actions.checkoutProductsSuccess(response.data.data));
      }
      return response;
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getProductCategories(params) {
  return async (dispatch) => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`/categories`, {
        headers: {
          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
      });
      dispatch(slice.actions.getCategoriesDataSuccess(response.data.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
//
export function getBrands() {
  return async (dispatch) => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`/brands`, {
        headers: {
          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
      });
      dispatch(slice.actions.getBrandsDataSuccess(response.data.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getProductsFilters() {
  return async (dispatch) => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`/products/filters`, {
        headers: {
          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
      });
      dispatch(slice.actions.getProductsFiltersSuccess(response.data.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
