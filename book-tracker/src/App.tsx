import './App.css'
import {Route, Routes} from "react-router-dom";
import HomePage from "./pages/HomePage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import NavBar from "./components/NavBar.tsx";
import BookDetailsPage from "./pages/BookDetailsPage.tsx";
import CreateEntryPage from "./pages/CreateEntryPage.tsx";
import EditEntryPage from "./pages/EditEntryPage.tsx";

function App() {

  return (
      <>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />}/>
          <Route path="/about" element={<AboutPage />}/>
          <Route path="/book/:bookId" element={<BookDetailsPage  />}/>
          <Route path="/book/:bookId/entry/new" element={<CreateEntryPage  />}/>
          <Route path="/book/:bookId/entry/:entryId/edit" element={<EditEntryPage  />}/>
        </Routes>
      </>

  )
}

export default App
