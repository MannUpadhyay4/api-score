import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import NotFound from "./pages/NotFound";
import FormLayout from "./components/layout/FormLayout";
import { LoginPage } from "./pages/LoginPage";
import ReviewPage from "./pages/Review";
import { ReviewListPage } from "./pages/ReviewListPage";
import { useAuthStore } from "./store/auth";

const ProtectedRoute = () => {
  const role = useAuthStore((state) => state.role);
  return role ? <Outlet /> : <Navigate to="/login" replace />;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<FormLayout />} />
            <Route path="/review" element={<ReviewListPage />} />
            <Route path="/review/:formId" element={<ReviewPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
