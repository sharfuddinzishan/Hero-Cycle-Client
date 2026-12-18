import './App.css';
import Header from './Component/Shared/Header/Header';
import Home from './Component/Home/Home';
import Account from './Component/Shared/Account/Account/Account';
import NotFound from './Component/Shared/NotFound/NotFound';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PrivateRoute from './PrivateRoute/PrivateRoute';
import AuthProvider from './context/AuthProvider';
import Dashboard from './Component/Dashboard/Dashboard/Dashboard';
import Bicycles from './Component/Bicycles/Bicycles';
import OrderNow from './Component/OrderNow/OrderNow';
import OrderUs from './Component/OrderUs/OrderUs';
import SingleBicycleDetails from './Component/SingleBicycleDetails/SingleBicycleDetails';

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home></Home>} />
            <Route path="/home" element={<Home></Home>} />
            <Route path="/account" element={<Account></Account>} />
            <Route path="/bicycles" element={<Bicycles></Bicycles>} />
            <Route path="/bicycles/:bicycleID" element={<SingleBicycleDetails></SingleBicycleDetails>} />
            <Route path="/ordernow/:cycleID" element={<PrivateRoute><OrderNow></OrderNow></PrivateRoute>} />
            <Route path="/orderus" element={<PrivateRoute><OrderUs></OrderUs></PrivateRoute>} />
            <Route path="/dashboard/*" element={<PrivateRoute><Dashboard></Dashboard></PrivateRoute>} />
            <Route path="*" element={<NotFound></NotFound>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
