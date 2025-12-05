import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import Root from "./Components/Root/Root.jsx";
import { RouterProvider } from "react-router-dom";
import Home from "./Components/Pages/Home/Home.jsx";
import LIstedbooks from "./Components/Pages/ListedBooks/LIstedbooks.jsx";
import PageToRead from "./Components/Pages/PageToRead/PageToRead.jsx";
import { loadBookData } from "./utilities/utilities.js";
import Loading from "./Components/Spinner/Loading.jsx";
import NotFound from "./Components/Pages/NotFound/NotFound.jsx";
import BookDetails from "./Components/Pages/BookDetails/BookDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: loadBookData,
        HydrateFallback:Loading
      },
      {
        path: "home",
        element: <Home></Home>,
        loader: loadBookData,
        HydrateFallback:Loading
      

      
      },
      {
        path: "listed-books",
        element: <LIstedbooks></LIstedbooks>,
        loader: loadBookData,
        HydrateFallback:Loading
      },
      {
        path: "page-to-read",
        element: <PageToRead></PageToRead>,
        loader: loadBookData,
        HydrateFallback:Loading
      },
      {
        path: "book-details/:bookId",
        element: <BookDetails></BookDetails>,
        loader: loadBookData,
        HydrateFallback:Loading
      },
      {
        path: "*",
        element:<NotFound></NotFound>
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
