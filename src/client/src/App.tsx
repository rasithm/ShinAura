import DesignEditor from './pages/DesignEditor';
import AdminProducts from './pages/AdminProducts';
import {AdminUser,AdminUsers} from './pages/AdminUsers';
import {AdminLogin,AdminShell,Dashboard} from './pages/Admin';
import Saved from './pages/Saved';
import Profile from './pages/Profile';
import { Route, Routes, useLocation } from 'react-router-dom';
import PromoStrip from './components/PromoStrip';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SignIn from './pages/SignIn';
import StudioPage from './pages/StudioPage';
import { PageBoundary } from './components/PageBoundary';
import './styles/info.css';
import Product from './pages/Product';
import Listing from './pages/Listing';
import Landing from './pages/Landing';
import Custom from './pages/Custom';

export default function App() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      {location.pathname === '/' && <PromoStrip />}
      {!location.pathname.startsWith('/admin') && <Header />}
      <div className="flex-1">
        <PageBoundary key={location.pathname}><Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin/designs/new" element={<AdminShell><DesignEditor/></AdminShell>}/>
          <Route path="/admin/designs/:id/edit" element={<AdminShell><DesignEditor/></AdminShell>}/>
          <Route path="/admin/designs" element={<AdminShell><AdminProducts/></AdminShell>}/>
          <Route path="/admin/users" element={<AdminShell><AdminUsers/></AdminShell>}/>
          <Route path="/admin/users/:id" element={<AdminShell><AdminUser/></AdminShell>}/>
          <Route path="/admin/login" element={<AdminLogin/>}/>
          <Route path="/admin" element={<AdminShell><Dashboard/></AdminShell>}/>
          <Route path="/custom" element={<Custom />} />
          <Route path="/likes" element={<Saved kind="likes"/>}/><Route path="/card" element={<Saved kind="card"/>}/>
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/signin" element={<SignIn/>}/>
          <Route path="/product/:code" element={<Product />} />
          <Route path="/shop/:category" element={<Listing />} />
          <Route path="*" element={<StudioPage />} />
        </Routes></PageBoundary>
      </div>
      {!location.pathname.startsWith('/admin') && <Footer />}
    </div>
  );
}
