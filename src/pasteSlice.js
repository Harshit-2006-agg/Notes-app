import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';
// import { loadConfigFromFile } from 'vite';

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    pastes: localStorage.getItem("mypastes")
    ? JSON.parse(localStorage.getItem("mypastes")) 
    : []
  },

  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("mypastes", JSON.stringify(state.pastes));
      toast.success("paste created successfully");
    },      
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item)=> item._id === paste._id);

      if(index >= 0){
        state.pastes[index] = paste;
        localStorage.setItem("mypastes", JSON.stringify(state.pastes));
        toast.success("paste updated successfully");
      }
    },
    resetAllPastes: (state, action) => {
        state.pastes = action.payload;

        localStorage.removeItem("mypastes");
      
    },
    removeFromPastes: (state, action)=>{
        const pasteId = action.payload;
        const index = state.pastes.findIndex((item)=> item._id === pasteId);
        
        if(index >= 0){
        state.pastes.splice(index, 1);
        localStorage.setItem("mypastes", JSON.stringify(state.pastes));
        toast.success("paste removed successfully");
      }
    },
  }
})

// Action creators are generated for each case reducer function
export const { updateToPastes, resetAllPastes, removeFromPastes, addToPastes } = pasteSlice.actions

export default pasteSlice.reducer