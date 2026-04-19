import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import HomePage from './components/pages/HomePage/HomePage.jsx'
import RulesPage from './components/pages/RulesPage/RulesPage.jsx'
import SchedulePage from './components/pages/SchedulePage/SchedulePage.jsx'
import SearchPage from './components/pages/SearchPage/SearchPage.jsx'
import ContactsPage from './components/pages/ContactsPage/ContactsPage.jsx'
import AdminPage from './components/pages/AdminPage/AdminPage.jsx'
import AddEventPage from './components/pages/AdminPage/AddEventPage/AddEventPage.jsx'
import EquipmentPage from './components/pages/AdminPage/EquipmentPage/EquipmentPage.jsx'
import LoginPage from './components/pages/LoginPage/LoginPage.jsx'
import AuthRoute from './components/AuthRoute/AuthRoute.jsx'
import NotFound from './components/pages/NotFound/NotFound.jsx'
import './index.css'

function AppRouter() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<App />}>
					<Route index element={<HomePage />} />
					<Route path="rules" element={<RulesPage />} />
					<Route path="schedule" element={<SchedulePage />} />
					<Route path="search" element={<SearchPage />} />
					<Route path="contacts" element={<ContactsPage />} />
					<Route path="login" element={<LoginPage />} />
					<Route path="admin" element={<AuthRoute requireAuth={true}><AdminPage /></AuthRoute>}>
						<Route path="add-event" element={<AuthRoute requireAuth={true}><AddEventPage /></AuthRoute>} />
						<Route path="equipment" element={<AuthRoute requireAuth={true}><EquipmentPage /></AuthRoute>} />
					</Route>
					<Route path="*" element={<NotFound />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<AppRouter />
	</React.StrictMode>,
)