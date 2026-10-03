import React from 'react';

export const metadata = {
  title: 'Política de Privacidade | Atividade Adaptada',
  description: 'Saiba como coletamos, usamos e protegemos seus dados.',
};

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Política de Privacidade</h1>
        
        <div className="space-y-6 text-slate-600 leading-relaxed text-sm md:text-base">
          <p>
            A sua privacidade é importante para nós. É política do <strong>Atividade Adaptada</strong> respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site e no aplicativo móvel.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">1. Informações que coletamos</h2>
          <p>
            Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço, como ao criar uma conta, postar atividades ou interagir na plataforma. Coletamos essas informações por meios justos e legais, com o seu conhecimento e consentimento.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Dados de Conta:</strong> Nome de usuário, endereço de e-mail e foto de perfil (quando fornecidos via Google ou e-mail).</li>
            <li><strong>Conteúdo Gerado:</strong> Postagens, comentários, curtidas e materiais didáticos que você compartilha publicamente no site e aplicativo.</li>
            <li><strong>Dados de Navegação:</strong> Utilizamos dados de acesso para entender como você interage com o nosso feed, permitindo que nosso algoritmo sugira conteúdos mais relevantes para você.</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">2. Uso das informações</h2>
          <p>
            As informações coletadas são utilizadas para manter e melhorar o funcionamento da plataforma, personalizar o seu feed (exibindo postagens com maior engajamento) e gerenciar a sua conta. Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">3. Publicidade e Cookies de Terceiros</h2>
          <p>
            O nosso site e aplicativo podem exibir anúncios fornecidos por parceiros (como o Google AdSense/AdMob). Esses parceiros podem usar cookies ou identificadores anônimos para exibir anúncios relevantes. Você pode gerenciar ou desativar essas opções nas configurações do seu navegador ou dispositivo.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">4. Direitos do Usuário (LGPD)</h2>
          <p>
            Você é livre para recusar a nossa solicitação de informações pessoais, compreendendo que talvez não possamos fornecer alguns dos serviços desejados (como curtir, comentar ou criar posts).
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">5. Exclusão de Conta e Dados Pessoais</h2>
          <p>
            Você tem o direito de solicitar a exclusão definitiva da sua conta e de todos os seus dados associados a qualquer momento no aplicativo e site <strong>Atividade Adaptada</strong>. Para solicitar a exclusão, siga os passos abaixo:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Envie um e-mail para <strong>atividadeadaptada.com@gmail.com</strong>.</li>
            <li>Utilize o assunto: <strong>"Solicitação de Exclusão de Conta"</strong>.</li>
            <li>Informe no corpo da mensagem o e-mail ou nome de usuário cadastrado na sua conta.</li>
          </ul>
          <p className="mt-2">
            Após o envio, sua conta e todos os dados e conteúdos associados serão permanentemente removidos de nossos servidores.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">6. Contato</h2>
          <p>
            Se você tiver alguma dúvida sobre esta Política de Privacidade ou sobre o tratamento dos seus dados, entre em contato conosco através do e-mail: <strong>atividadeadaptada.com@gmail.com</strong>.
          </p>

          <div className="mt-12 pt-6 border-t border-slate-200 text-sm text-slate-400">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </div>
        </div>
      </div>
    </div>
  );
}