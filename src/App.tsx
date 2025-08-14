import React from 'react';
import DragDrop from './components/drag&drop';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
     <ToastContainer />
    <DragDrop/>
    </>
  );
}

export default App;