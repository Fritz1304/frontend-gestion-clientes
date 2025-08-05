import './App.css'
import ListClientesComponent from './components/ListClientesComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddClientComponent from './components/AddClientComponent'

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <HeaderComponent/>
          <div className='container'>
            <Routes>
              <Route exact path='/' element={<ListClientesComponent/>}/>
              <Route  path='/clientes' element={<ListClientesComponent/>}/>
              <Route  path='/add-cliente' element={<AddClientComponent/>}/>
              <Route  path='/edit-cliente/:id' element={<AddClientComponent/>}/>
            </Routes>
            </div>
            <FooterComponent/>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
