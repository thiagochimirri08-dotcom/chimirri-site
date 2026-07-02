import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade da Chimirri Transportes conforme a LGPD (Lei 13.709/2018).",
  alternates: { canonical: "/privacidade" },
};

export default function Privacidade() {
  return (
    <LegalLayout title="Política de Privacidade">
      <p>
        Esta Política de Privacidade descreve como a {company.legalName}
        (&quot;{company.name}&quot;), inscrita no CNPJ {company.cnpj}, trata os dados pessoais
        coletados por meio deste site, em conformidade com a Lei Geral de Proteção de Dados
        Pessoais (Lei nº 13.709/2018 - LGPD).
      </p>

      <h2>1. Controlador dos dados</h2>
      <p>
        {company.name} - {company.address.full}. Contato: {company.email} | {company.phone}.
      </p>

      <h2>2. Dados que coletamos</h2>
      <p>
        Coletamos apenas os dados que você nos fornece voluntariamente, como nome, e-mail e
        mensagem enviados pelo formulário de contato ou por WhatsApp.
      </p>

      <h2>3. Finalidade do tratamento</h2>
      <p>
        Utilizamos os dados exclusivamente para responder a solicitações, prestar informações
        sobre nossos serviços de transporte escolar e de eventos e manter contato com você.
      </p>

      <h2>4. Compartilhamento</h2>
      <p>
        Não vendemos nem compartilhamos seus dados com terceiros, exceto quando necessário para
        cumprir obrigações legais ou regulatórias.
      </p>

      <h2>5. Armazenamento e segurança</h2>
      <p>
        Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra
        acessos não autorizados, perda ou uso indevido.
      </p>

      <h2>6. Direitos do titular</h2>
      <p>
        Nos termos da LGPD, você pode solicitar a confirmação da existência de tratamento, o
        acesso, a correção, a anonimização, a portabilidade ou a exclusão dos seus dados, bem como
        revogar consentimentos. Para exercer esses direitos, entre em contato pelo e-mail{" "}
        {company.email}.
      </p>

      <h2>7. Alterações</h2>
      <p>
        Esta política pode ser atualizada a qualquer momento. A versão vigente estará sempre
        disponível nesta página.
      </p>
    </LegalLayout>
  );
}
