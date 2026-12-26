import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router';
import MainLayout from './components/MainLayout';
import HomePage from './pages/HomePage';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import NotFound from './pages/NotFound';
import TransferMoney from './pages/TransferMoney';
import TransactionPage from './pages/TransactionPage';
import CardPage from './pages/CardPage';
import PaymentPage from './pages/PaymentPage';
import MyProfilePage from './pages/MyProfilePage';

const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="transfer" element={<TransferMoney />} />
                <Route path="transactions" element={<TransactionPage />} />
                <Route path="cards" element={<CardPage />} />
                <Route path="payments" element={<PaymentPage />} />
                <Route path="profile" element={<MyProfilePage />} />
            </Route>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<NotFound />} />
        </>,
    ),
);

export default function App() {
    return <RouterProvider router={router} />;
}
