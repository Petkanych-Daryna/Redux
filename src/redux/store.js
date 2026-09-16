import { configureStore, createSlice } from "@reduxjs/toolkit";

const savedContacts = localStorage.getItem("contacts");
const initialItems = savedContacts
  ? JSON.parse(savedContacts)
  : [
      {
        id: "1",
        name: "Rosie Simpson",
        number: "459 124 76 56",
        email: "rosiesimpson@gmail.com",
      },
      {
        id: "2",
        name: "Hermione Granger",
        number: "443 892 09 12",
        email: "hermionegranger@gmail.com",
      },
    ];

const contactsSlice = createSlice({
  name: "contacts",
  initialState: {
    items: initialItems,
    filter: "",
  },
  reducers: {
    addContact: (state, action) => {
      action.payload;
      state.items.push(action.payload);
      localStorage.setItem("contacts", JSON.stringify(state.items));
    },
    deleteContact: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("contacts", JSON.stringify(state.items));
    },
    changeFilter: (state, action) => {
      state.filter = action.payload;
    },
    updateContact: (state, action) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (index !== -1) {
        state.items[index] = action.payload;
        localStorage.setItem("contacts", JSON.stringify(state.items));
      }
    },
  },
});

export const { addContact, deleteContact, changeFilter, updateContact } =
  contactsSlice.actions;

export const store = configureStore({
  reducer: {
    contacts: contactsSlice.reducer,
  },
});
