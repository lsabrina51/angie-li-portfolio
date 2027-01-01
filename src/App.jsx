import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'


//import views 
import AlbumView from './views/AlbumView'
import ContactView from './views/ContactView'
import PricingView from './views/PricingView'
import WelcomePageView from './views/WelcomePageView'
import WorksView from './views/WorksView'


function App() {

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
      <Route path="/" element={<WorksView/>} />
      <Route path="/welcome-page"  element={<WelcomePageView/>} />
      <Route path="works/:worksId?"  element={<WorksView />}/> {/*Optional works*/}
      <Route path="/pricing"  element={<PricingView/>}/>
      <Route path="/contact" element={<ContactView/>}/> 
      <Route path="/albums/:albumId" element={<AlbumView/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
