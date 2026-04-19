import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AuthWrapper from './AuthWrapper.jsx'
import App from './App.jsx'
import HomePage from './components/pages/HomePage/HomePage.jsx'
import RulesPage from './components/pages/RulesPage/RulesPage.jsx'
import SchedulePage from './components/pages/SchedulePage/SchedulePage.jsx'
import SearchPage from './components/pages/SearchPage/SearchPage.jsx'
import ContactsPage from './components/pages/ContactsPage/ContactsPage.jsx'
import NotFound from './components/pages/NotFound/NotFound.jsx'
import ApiTester from './ApiTester.jsx'
import './index.css'


function AppRouter() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<AuthWrapper />}>
				
					<Route path="/" element={<App />}>
						
						<Route index element={<HomePage />} />
						
						<Route path="rules" element={<RulesPage />} />

						<Route path="schedule" element={<SchedulePage />} />

						<Route path="search" element={<SearchPage />} />

						<Route path="contacts" element={<ContactsPage />} />
						
						<Route path="api-tester" element={<ApiTester />} />
						
						<Route path="*" element={<NotFound />} />
						
					</Route>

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