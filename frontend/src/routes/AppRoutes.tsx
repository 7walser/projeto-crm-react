import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '@/features/auth/LoginPage';
import DashboardPage from '@/features/dashboard/DashboardPage';
import MainLayout from '@/layouts/MainLayout';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected — nested inside MainLayout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DashboardPage />} />
            {/* Módulos futuros */}
            <Route path="/vendas" element={<Placeholder name="Vendas" />} />
            <Route path="/suprimentos" element={<Placeholder name="Suprimentos" />} />
            <Route path="/producao" element={<Placeholder name="Produção" />} />
            <Route path="/financeiro" element={<Placeholder name="Financeiro" />} />
            <Route path="/clientes" element={<Placeholder name="Clientes" />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/** Placeholder temporário para módulos ainda não implementados */
function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center h-64">
      <p className="text-surface-400 dark:text-surface-600 text-lg">
        🚧 Módulo <strong>{name}</strong> — em desenvolvimento
      </p>
    </div>
  );
}
