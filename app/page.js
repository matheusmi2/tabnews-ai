import { Suspense } from "react";
import { connection } from "next/server";
import Celebration from "./celebration";

const tabNewsUrl = "https://www.tabnews.com.br/";

export const metadata = { title: "TabNews em construção" };

async function PublishedCount() {
  await connection();
  try {
    const response = await fetch(
      `${tabNewsUrl}api/v1/contents?per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );
    const total = response.headers.get("x-pagination-total-rows");

    if (response.ok && total && /^\d+$/.test(total)) {
      return (
        <p>
          <strong>{Number(total).toLocaleString("pt-BR")}</strong> conteúdos
          publicados no TabNews
        </p>
      );
    }
  } catch {
    // A página continua disponível se a API estiver fora do ar.
  }

  return <p>Total de conteúdos indisponível no momento.</p>;
}

export default function Home() {
  return (
    <main>
      <Celebration />
      <h1>Em construção</h1>
      <p>
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense fallback={<p>Consultando o total de conteúdos…</p>}>
        <PublishedCount />
      </Suspense>
      <a className="tabnews-link" href={tabNewsUrl}>
        Visite o TabNews oficial
      </a>
    </main>
  );
}
