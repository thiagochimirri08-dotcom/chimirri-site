import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site institucional da Chimirri Transportes.",
  alternates: { canonical: "/termos" },
};

export default function Termos() {
  return (
    <LegalLayout title="Termos de Uso">
      <p>
        Ao acessar e utilizar o site da {company.name}, você concorda com os termos descritos
        abaixo. Recomendamos a leitura atenta deste documento.
      </p>

      <h2>1. Objeto</h2>
      <p>
        Este site tem caráter exclusivamente institucional e informativo, apresentando os serviços
        de transporte escolar e de eventos oferecidos pela {company.name}.
      </p>

      <h2>2. Uso do site</h2>
      <p>
        O usuário compromete-se a utilizar o site de forma lícita, não praticando atos que possam
        prejudicar seu funcionamento ou de terceiros.
      </p>

      <h2>3. Propriedade intelectual</h2>
      <p>
        Todo o conteúdo deste site, incluindo textos, imagens, logotipo e marca, pertence à{" "}
        {company.name} e é protegido pela legislação aplicável.
      </p>

      <h2>4. Limitação de responsabilidade</h2>
      <p>
        As informações aqui apresentadas têm caráter informativo. A {company.name} não se
        responsabiliza por decisões tomadas com base exclusivamente no conteúdo do site.
      </p>

      <h2>5. Contato</h2>
      <p>
        Dúvidas sobre estes Termos podem ser encaminhadas para {company.email} ou {company.phone}.
      </p>
    </LegalLayout>
  );
}
