const title = 'Dólar comercial é cotado a R$ 5,57';

export const metadata = { title };

export default function Home() {
  return (
    <article>
      <h1>{title}</h1>
      <p>
        Na manhã desta terça-feira, 1º de dezembro de 2026, o dólar comercial valia R$ 5,5684,
        com queda de 0,02% em relação ao pregão anterior, segundo o{' '}
        <a href="https://cotacaododia.com/dolar/">Cotação do Dia</a>.
      </p>
    </article>
  );
}
