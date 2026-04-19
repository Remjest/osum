import { Outlet } from 'react-router-dom';
import Header from './components/sections/Header/Header';
import Footer from './components/sections/Footer/Footer';

const App = () => {
  return (
    <div className="app-layout">
      <Header />
      <main className="base-container app-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default App;