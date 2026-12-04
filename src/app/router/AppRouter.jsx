import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PortfolioPage from '@/pages/portfolio/PortfolioPage'
import PedidosPage from '@/pages/pedidos/PedidosPage'
import LoginPage from '@/pages/login/LoginPage'
import ForgotPasswordPage from '@/pages/login/ForgotPasswordPage'
import ResetPasswordPage from '@/pages/login/ResetPasswordPage'
import RegisterClientPage from '@/pages/register/RegisterClientPage'
import RegisterEmployeePage from '@/pages/register/RegisterEmployeePage'
import RegisterEnterprisePage from '@/pages/register/RegisterEnterprisePage'
import RegisterAddressPage from '@/pages/register/RegisterAddressPage'
import PageNotFind from '@/pages/Page-Not-Find/PageNotFind'
import RegistrationSuccessPage from '@/pages/register/RegisterSuccessPage'
import EmployeePage from '@/pages/employee/EmployeePage'
import EmployeeEditPage from '@/pages/employee/EmployeeEditPage'
import GraficaRoute from '@/app/router/GraficaRoute'
import ClientRoute from '@/app/router/ClientRoute'
import EmBrevePage from '@/pages/em-breve/EmBrevePage'
import ListaInteressePage from '@/pages/lista-interesse/ListaInteressePage'
import MeusPedidosPage from '@/pages/meus-pedidos/MeusPedidosPage'
import HistoricoPedidosPage from '@/pages/historico-pedidos/HistoricoPedidosPage'
import DashboardPedidosPage from '@/pages/dashboards/DashboardPedidosPage'
import NovoPedidoPage from '@/pages/novo-pedido/NovoPedidoPage'
import EditarPedidoPage from '@/pages/editar-pedido/EditarPedidoPage'
import ConfiguracoesPage from '@/pages/configuracoes/ConfiguracoesPage'
import TermsPage from '@/pages/termos/TermsPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pagina de erro */}
        <Route path="*" element={<PageNotFind />} />
        {/* Pagina de portfolio */}
        <Route path="/" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio" element={<ClientRoute><PortfolioPage /></ClientRoute>} />
        {/* Logins e cadastros*/}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/termos" element={<TermsPage />} />
        <Route path="/login/esqueci-senha" element={<ForgotPasswordPage />} />
        <Route path="/login/reset-senha" element={<ResetPasswordPage />} />
        <Route path="/cadastro/cliente" element={<RegisterClientPage />} />
        <Route path="/cadastro/empresa" element={<RegisterEnterprisePage />} />
        <Route path="/cadastro/endereco" element={<RegisterAddressPage />} />
        <Route path="/cadastro/sucesso" element={<RegistrationSuccessPage />} />
        <Route path="/funcionario/cadastro" element={<GraficaRoute requireAdmin={true}><RegisterEmployeePage /></GraficaRoute>} />
        {/* Páginas do cliente */}
        <Route path="/lista-interesse" element={<ClientRoute><ListaInteressePage /></ClientRoute>} />
        <Route path="/meus-pedidos" element={<ClientRoute><MeusPedidosPage /></ClientRoute>} />
        <Route path="/historico-pedidos" element={<ClientRoute><HistoricoPedidosPage /></ClientRoute>} />
        <Route path="/configuracoes" element={<ClientRoute><ConfiguracoesPage /></ClientRoute>} />
        {/* Painel kanban — acesso restrito ao CNPJ da gráfica */}
        <Route path="/pedidos" element={<GraficaRoute><PedidosPage /></GraficaRoute>} />
        <Route path="/pedidos/novo" element={<GraficaRoute requireAdmin={true}><NovoPedidoPage /></GraficaRoute>} />
        <Route path="/pedidos/:id/editar" element={<GraficaRoute requireAdmin={true}><EditarPedidoPage /></GraficaRoute>} />
        <Route path='/pedidos/dashboard' element={<GraficaRoute requireAdmin={true}><DashboardPedidosPage /></GraficaRoute>} />
        <Route path="/funcionario" element={<GraficaRoute requireAdmin={true}><EmployeePage /></GraficaRoute>} />
        <Route path='/funcionario/editar/:id' element={<GraficaRoute requireAdmin={true}><EmployeeEditPage /></GraficaRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
