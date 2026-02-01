import { Route, Routes } from "react-router"
import NavBar from "./components/Header/NavBar"
import Sidebar from "./components/Header/Sidebar"
import AddMoney from "./pages/AddMony"
import Dashboard from "./pages/Dashboard"
import Transactions from "./pages/Transactions"

function App() {

  return (
    <>

    <NavBar />
    <Sidebar />
    <Routes>
        {/* Define your routes here */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/add-money" element={<AddMoney />} />
    </Routes>
    </>
  )
}

export default App
