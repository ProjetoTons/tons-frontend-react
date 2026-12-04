import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { consultarStatusTermos, registrarAceiteTermos } from "@/entities/usuario/api/termosApi";
import { clearSession, getToken, getUsuario, TERMOS_REDIRECT_KEY } from "@/shared/api/authToken";
import { env } from "@/shared/config/env";

function getDestinoPadrao(usuario) {
  const cnpjUsuario = (usuario?.cnpj ?? "").replace(/\D/g, "");
  return cnpjUsuario && cnpjUsuario === env.cnpjGrafica ? "/pedidos" : "/portfolio";
}

export default function TermsFeatureUi() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [termsAvailable, setTermsAvailable] = useState(false);
  const [aceitou, setAceitou] = useState(false);
  const [versao, setVersao] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const destino = location.state?.from
    || sessionStorage.getItem(TERMOS_REDIRECT_KEY)
    || getDestinoPadrao(getUsuario());

  useEffect(() => {
    let active = true;

    if (!getToken()) return () => {
      active = false;
    };

    consultarStatusTermos()
      .then((status) => {
        if (!active) return;
        if (status.aceito) {
          sessionStorage.removeItem(TERMOS_REDIRECT_KEY);
          navigate(destino, { replace: true });
          return;
        }
        setVersao(status.versaoAtual ?? "");
        setTermsAvailable(true);
      })
      .catch(() => {
        if (active) setErrorMessage("Não foi possível carregar o status dos termos. Tente novamente.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [destino, navigate]);

  if (!getToken()) {
    return <Navigate to="/login" replace />;
  }

  const handleAceitar = async (event) => {
    event.preventDefault();
    if (!aceitou || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      await registrarAceiteTermos();
      sessionStorage.removeItem(TERMOS_REDIRECT_KEY);
      navigate(destino, { replace: true });
    } catch {
      setErrorMessage("Não foi possível registrar seu aceite. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSair = () => {
    clearSession();
    sessionStorage.removeItem(TERMOS_REDIRECT_KEY);
    navigate("/login", { replace: true });
  };

  return (
    <main className="h-dvh overflow-hidden bg-[#F8F9FA] flex items-center justify-center px-4 py-3 font-sans">
      <section className="w-full max-w-2xl h-full max-h-full bg-white p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col">
        <h1 className="shrink-0 text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          TERMOS DE USO DA PLATAFORMA
        </h1>
        <p className="shrink-0 text-sm text-gray-500 mb-4">
          Leia os termos e confirme que concorda para continuar usando a aplicação.
          {versao && <span className="block mt-1">Versão vigente: {versao}</span>}
        </p>

        <div className="min-h-0 flex-1 overflow-y-auto border border-gray-200 bg-gray-50 p-4 sm:p-6 text-sm leading-6 text-gray-700 space-y-5">
          <p><strong>Última atualização:</strong> 02 de dezembro de 2026</p>

          <section>
            <h2 className="font-semibold text-gray-900">1. Aceitação dos Termos</h2>
            <p>Ao acessar e utilizar a plataforma, o usuário declara que leu, compreendeu e concorda com as condições estabelecidas neste Termo de Uso.</p>
            <p>Caso não concorde com alguma das disposições apresentadas, o usuário deverá deixar de utilizar a plataforma.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">2. Objetivo da Plataforma</h2>
            <p>A plataforma tem como objetivo disponibilizar um ambiente para visualização de produtos personalizados, consulta de informações e acompanhamento do andamento de pedidos realizados junto à Ton’s Personalizados.</p>
            <p>Por meio do sistema, o usuário poderá:</p>
            <ul className="list-disc pl-6">
              <li>Visualizar o catálogo de produtos disponíveis;</li>
              <li>Consultar modelos, estampas, personalizações e demais características dos produtos;</li>
              <li>Selecionar produtos de seu interesse;</li>
              <li>Acompanhar o andamento de pedidos previamente registrados na plataforma;</li>
              <li>Consultar informações relacionadas aos seus pedidos.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">3. Funcionamento das Compras</h2>
            <p>A plataforma não realiza vendas, transações financeiras ou processamento de pagamentos diretamente em seu ambiente.</p>
            <p>A seleção ou visualização de um produto não representa a efetivação de uma compra, reserva de estoque ou confirmação de pedido.</p>
            <p>A negociação comercial, definição de valores finais, confirmação de disponibilidade, condições de pagamento e conclusão da compra são realizadas separadamente, por meio dos canais de atendimento disponibilizados pela Ton’s Personalizados.</p>
            <p>Caso o usuário manifeste interesse em adquirir um produto, deverá entrar em contato com a empresa para dar continuidade ao processo de compra.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">4. Cadastro e Responsabilidades do Usuário</h2>
            <p>Para utilizar determinadas funcionalidades, poderá ser necessário realizar um cadastro na plataforma.</p>
            <p>O usuário compromete-se a:</p>
            <ul className="list-disc pl-6">
              <li>Fornecer informações verdadeiras, completas e atualizadas durante o cadastro;</li>
              <li>Manter a confidencialidade de suas credenciais de acesso;</li>
              <li>Não compartilhar sua conta com terceiros;</li>
              <li>Utilizar a plataforma exclusivamente para suas finalidades previstas;</li>
              <li>Não realizar atividades que possam comprometer o funcionamento, a segurança ou a integridade do sistema.</li>
            </ul>
            <p>O usuário é responsável pelas atividades realizadas por meio de sua conta, devendo comunicar à Ton’s Personalizados qualquer suspeita de acesso não autorizado.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">5. Acompanhamento de Pedidos</h2>
            <p>A plataforma permite que o usuário consulte informações sobre o andamento de pedidos previamente registrados pela Ton’s Personalizados.</p>
            <p>As informações apresentadas possuem caráter informativo e refletem os dados disponibilizados no sistema pela equipe responsável.</p>
            <p>Eventuais dúvidas, divergências ou solicitações de alteração relacionadas aos pedidos deverão ser encaminhadas diretamente aos canais de atendimento da empresa.</p>
            <p>A visualização de uma etapa ou status no sistema não substitui a confirmação oficial de entrega ou conclusão do pedido.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">6. Produtos e Personalizações</h2>
            <p>As imagens, descrições, modelos e demais informações disponibilizadas no catálogo têm como finalidade apresentar as opções de produtos oferecidas pela Ton’s Personalizados.</p>
            <p>Devido às características dos processos de personalização e produção, poderão existir pequenas diferenças entre as imagens ilustrativas e os produtos finais.</p>
            <p>A disponibilidade, as possibilidades de personalização e as condições de fornecimento deverão ser confirmadas diretamente com a empresa durante a negociação comercial.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">7. Privacidade e Proteção de Dados</h2>
            <p>A Ton’s Personalizados poderá coletar e utilizar dados pessoais fornecidos pelo usuário, como nome, endereço, telefone e informações necessárias para o cadastro e acompanhamento dos pedidos.</p>
            <p>O tratamento dessas informações ocorrerá de acordo com a legislação aplicável, especialmente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).</p>
            <p>Os dados serão utilizados para viabilizar as funcionalidades da plataforma, manter o relacionamento com os usuários e permitir o acompanhamento dos pedidos.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">8. Disponibilidade e Funcionamento do Sistema</h2>
            <p>A Ton’s Personalizados buscará manter a plataforma disponível e funcionando adequadamente.</p>
            <p>Entretanto, poderão ocorrer interrupções temporárias decorrentes de manutenções, atualizações, falhas técnicas ou fatores externos que afetem a infraestrutura do sistema.</p>
            <p>A empresa não garante disponibilidade ininterrupta da plataforma, mas buscará solucionar eventuais problemas que comprometam sua utilização.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">9. Alterações nos Termos de Uso</h2>
            <p>A empresa poderá atualizar este Termo de Uso sempre que necessário, seja para adequação legal, melhorias operacionais ou alterações nas funcionalidades da plataforma.</p>
            <p>Quando houver alterações relevantes, o usuário poderá ser solicitado a realizar um novo aceite para continuar utilizando o sistema.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">10. Disposições Gerais</h2>
            <p>O usuário declara estar ciente de que a plataforma funciona como um ambiente de consulta de produtos e acompanhamento de pedidos, não constituindo, por si só, um canal de realização ou conclusão de compras.</p>
            <p>As condições comerciais eventualmente estabelecidas entre o usuário e a Ton’s Personalizados serão tratadas separadamente, pelos canais de atendimento disponibilizados.</p>
            <p>Os casos não previstos neste documento serão tratados conforme a legislação brasileira aplicável.</p>
          </section>

          <section>
            <h2 className="font-semibold text-gray-900">11. Contato</h2>
            <p>Em caso de dúvidas, solicitações ou problemas relacionados à utilização da plataforma, o usuário poderá entrar em contato com a empresa por meio dos canais oficiais de atendimento disponibilizados no sistema.</p>
          </section>

          <p className="font-semibold text-gray-900">Ao aceitar este documento, o usuário declara estar ciente das condições de utilização da plataforma e concorda com as disposições estabelecidas neste Termo de Uso.</p>
        </div>

        {errorMessage && (
          <div role="alert" className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm">
            {errorMessage}
          </div>
        )}

        <form className="shrink-0 mt-4" onSubmit={handleAceitar}>
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={aceitou}
              onChange={(event) => setAceitou(event.target.checked)}
              disabled={isLoading || isSubmitting}
              className="mt-1 accent-[#FFE300]"
            />
            <span>Li e aceito os termos de uso.</span>
          </label>

          <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-between gap-3">
            <button
              type="button"
              onClick={handleSair}
              className="px-5 py-3 text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50"
            >
              Sair da conta
            </button>
            <button
              type="submit"
              disabled={isLoading || isSubmitting || !termsAvailable || !aceitou}
              className="px-5 py-3 bg-[#FFE300] text-black text-sm font-bold disabled:bg-gray-200 disabled:text-gray-400"
            >
              {isLoading ? "Carregando..." : isSubmitting ? "Registrando..." : "Aceitar e continuar"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
