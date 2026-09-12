import React from 'react';

export const metadata = {
  title: 'Termos de Uso e Política de Privacidade | [AtividadeAdaptada.com.br]',
  description: 'Regras de utilização, política de privacidade e diretrizes de conteúdo da nossa plataforma.',
};

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-8">
          Termos de Uso e Política de Privacidade
        </h1>
        
        <div className="space-y-6 text-slate-600 leading-relaxed text-sm md:text-base">
          <p>
            Ao acessar o aplicativo ou site <strong>[Atividadeadaptada.com.br]</strong>, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum destes termos, está proibido de usar ou acessar esta plataforma.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">
            1. Criação de Conta, Coleta e Segurança de Dados
          </h2>
          <p>
            Para interagir na plataforma (postar, comentar, curtir, salvar), você precisará criar uma conta.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Dados Coletados:</strong> Coletamos informações básicas como nome, endereço de e-mail e foto de perfil unicamente para identificação, autenticação e funcionamento das ferramentas do aplicativo.
            </li>
            <li>
              <strong>Armazenamento e Proteção:</strong> Seus dados são armazenados com segurança através da infraestrutura do Firebase/Google. Não vendemos ou compartilhamos seus dados pessoais com terceiros.
            </li>
            <li>
              <strong>Exclusão de Dados:</strong> O usuário tem o direito de solicitar a exclusão de sua conta e de todos os seus dados armazenados a qualquer momento através das configurações do aplicativo ou enviando um e-mail para o suporte.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">
            2. Conteúdo Gerado pelo Usuário (UGC) e Moderação
          </h2>
          <p>
            A nossa plataforma permite que educadores e usuários compartilhem materiais, atividades, artigos e comentários.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Tolerância Zero:</strong> É estritamente proibido publicar conteúdos ofensivos, ilegais, com discurso de ódio, conteúdo sexual ou de nudez, violência, assédio, plágio, spam ou materiais que violem os direitos de terceiros.
            </li>
            <li>
              <strong>Licença:</strong> Ao postar qualquer conteúdo, você garante que possui os direitos autorais do material e concede ao <strong>[Atividadeadaptada.com.br]</strong> uma licença não exclusiva para exibir esse conteúdo no feed da plataforma.
            </li>
            <li>
              <strong>Ferramentas de Moderação e Denúncia:</strong> O aplicativo disponibiliza ferramentas integradas para que qualquer usuário possa <strong>denunciar conteúdos impróprios</strong> e <strong>bloquear usuários indesejados</strong> diretamente na interface.
            </li>
            <li>
              <strong>Prazo de Ação:</strong> Conteúdos denunciados serão analisados e removidos pela equipe de moderação no prazo máximo de <strong>24 horas</strong>. Contas que violarem repetidamente estas regras serão banidas permanentemente sem aviso prévio.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">
            3. Isenção de Responsabilidade
          </h2>
          <p>
            Os materiais no site e aplicativo são fornecidos &quot;como estão&quot;. O <strong>[Atividadeadaptada.com.br]</strong> não oferece garantias, expressas ou implícitas, sobre a exatidão ou confiabilidade dos materiais pedagógicos postados pelos usuários. O uso de qualquer material encontrado aqui é de sua inteira responsabilidade.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">
            4. Modificações dos Termos
          </h2>
          <p>
            O <strong>[Atividadeadaptada.com.br]</strong> pode revisar estes termos e política de privacidade a qualquer momento, sem aviso prévio. Ao usar esta plataforma, você concorda em ficar vinculado à versão atual deste documento.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">
            5. Legislação Aplicável
          </h2>
          <p>
            Estes termos e condições são regidos e interpretados de acordo com as leis da República Federativa do Brasil (incluindo a LGPD - Lei Geral de Proteção de Dados), e você se submete à jurisdição dos tribunais brasileiros.
          </p>

          <div className="mt-12 pt-6 border-t border-slate-200 text-sm text-slate-400">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </div>
        </div>
      </div>
    </div>
  );
}