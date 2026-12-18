import AuthProvider from "./AuthProvider.jsx";
import Login from "./Login.jsx";
import Referral from "./Referral.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import StaffRolesProvider from "./StaffRolesProvider.jsx";
import DashboardLayout from "./DashboardLayout.jsx";
import DashboardStats from "./DashboardStats.jsx";
import Tasks from "./Tasks.jsx";
import Leads from "./Leads.jsx";
import LeadHistory from "./LeadHistory.jsx";
import Quotations from "./Quotations.jsx";
import QuotationForm from "./QuotationForm.jsx";
import QuotationView from "./QuotationView.jsx";
import Invoices from "./Invoices.jsx";
import InvoiceView from "./InvoiceView.jsx";
import AdminRoute from "./AdminRoute.jsx";
import Staff from "./Staff.jsx";
import StaffDetails from "./StaffDetails.jsx";
import StaffAnalytics from "./StaffAnalytics.jsx";
import ProductPrices from "./ProductPrices.jsx";
import Contacts from "./Contacts.jsx";
import ContactDetails from "./ContactDetails.jsx";
import Inventory from "./Inventory.jsx";
import Estimations from "./Estimations.jsx";
import Orders from "./Orders.jsx";
import OrderDetails from "./OrderDetails.jsx";
import Payments from "./Payments.jsx";
import PaymentReceipt from "./PaymentReceipt.jsx";
import Settings from "./Settings.jsx";
import {
  J,
  BrowserRouter,
  Toaster,
  Routes,
  Route,
  Navigate,
} from "./shared.jsx";
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position={`top-right`}
          toastOptions={{
            duration: 4e3,
            style: {
              background: `#ffffff`,
              color: `#1e293b`,
              borderRadius: `24px`,
              padding: `16px 24px`,
              fontSize: `13px`,
              fontWeight: `900`,
              textTransform: `uppercase`,
              letterSpacing: `0.05em`,
              boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.15)`,
              border: `1px solid rgba(255, 255, 255, 0.2)`,
            },
          }}
        />
        <Routes>
          <Route path={`/login`} element={<Login />} />
          <Route path={`/register`} element={<Navigate to={`/login`} />} />
          <Route path={`/referral`} element={<Referral />} />
          <Route
            path={`/dashboard/*`}
            element={
              <ProtectedRoute>
                <StaffRolesProvider>
                  <DashboardLayout>
                    <Routes>
                      <Route path={`stats`} element={<DashboardStats />} />
                      <Route path={`tasks`} element={<Tasks />} />
                      <Route
                        path={`tasks/by-type/:taskId`}
                        element={<Tasks />}
                      />
                      <Route path={`leads`} element={<Leads />} />
                      <Route
                        path={`leads/:id/history`}
                        element={<LeadHistory />}
                      />
                      <Route path={`quotations`} element={<Quotations />} />
                      <Route
                        path={`quotations/create`}
                        element={<QuotationForm />}
                      />
                      <Route
                        path={`quotations/edit/:id`}
                        element={<QuotationForm />}
                      />
                      <Route
                        path={`quotations/view/:id`}
                        element={<QuotationView />}
                      />
                      <Route path={`invoices`} element={<Invoices />} />
                      <Route
                        path={`invoices/view/:id`}
                        element={<InvoiceView />}
                      />
                      <Route
                        path={`staff`}
                        element={
                          <AdminRoute>
                            <Staff />
                          </AdminRoute>
                        }
                      />
                      <Route
                        path={`staff/:id`}
                        element={
                          <AdminRoute>
                            <StaffDetails />
                          </AdminRoute>
                        }
                      />
                      <Route
                        path={`staff-analytics`}
                        element={
                          <AdminRoute>
                            <StaffAnalytics />
                          </AdminRoute>
                        }
                      />
                      <Route
                        path={`product-prices`}
                        element={
                          <AdminRoute>
                            <ProductPrices />
                          </AdminRoute>
                        }
                      />
                      <Route path={`contacts`} element={<Contacts />} />
                      <Route
                        path={`contacts/:id`}
                        element={<ContactDetails />}
                      />
                      <Route
                        path={`inventory`}
                        element={
                          <AdminRoute>
                            <Inventory />
                          </AdminRoute>
                        }
                      />
                      <Route path={`estimations`} element={<Estimations />} />
                      <Route path={`orders`} element={<Orders />} />
                      <Route path={`orders/:id`} element={<OrderDetails />} />
                      <Route path={`payments`} element={<Payments />} />
                      <Route
                        path={`payments/receipt/:id`}
                        element={<PaymentReceipt />}
                      />
                      <Route
                        path={`settings`}
                        element={
                          <AdminRoute>
                            <Settings />
                          </AdminRoute>
                        }
                      />
                      <Route path={`*`} element={<Navigate to={`stats`} />} />
                    </Routes>
                  </DashboardLayout>
                </StaffRolesProvider>
              </ProtectedRoute>
            }
          />
          <Route path={`/`} element={<Navigate to={`/dashboard`} />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
