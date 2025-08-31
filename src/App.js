
import Body from './Components/Body'

import About from './Pages/About'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import CatPage from './Pages/CatPage'
import Chow_ChowPage from './Pages/Chow_ChowPage'
import GermanShepherdPage from './Pages/GermanShepherdPage'
import LabradorPage from './Pages/LabradorPage'
import PomeranianPage from './Pages/PomeranianPage'
import Pugs from './Pages/PugsPage'
import Rottweilers from './Pages/RottweilersPage'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import PugsPage from './Pages/PugsPage'
import RottweilersPage from './Pages/RottweilersPage'

function App() {
  return (
    
   <BrowserRouter>
<Routes>
 <Route path='/'element={<Body/>}/>
 
 <Route path='/About'element={<About/>}/>
 <Route path='/Contact'element={<Contact/>}/>
 <Route path='/login' element={<Login/>}/>
 <Route path='/Cat' element={<CatPage/>}/>
 <Route path='/Chowchow' element={<Chow_ChowPage/>}/>
 <Route path='/Germanshepherd' element={<GermanShepherdPage/>}/>
 <Route path='/Labrador' element={<LabradorPage/>}/>
 <Route path='/Pomerani'element={<PomeranianPage/>}/>
 <Route path='/Pugs'element={<PugsPage/>}/>
 <Route path='/Rottweilers'element={<RottweilersPage/>}/>
 </Routes>

   </BrowserRouter>
     
  );
}

export default App;
