/** Locomotiva e vagão. A frente aponta para a direita. */
export function Trem() {
  return (
    <svg viewBox="0 0 236 92" className="trem-desenho" aria-hidden="true">
      <defs>
        <pattern id="fumaca" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1.15" /><circle cx="3" cy="3" r="1.15" />
        </pattern>
      </defs>
      <g fill="url(#fumaca)">
        <circle cx="186" cy="17" r="8" /><circle cx="172" cy="12" r="11" /><circle cx="150" cy="13" r="9" /><circle cx="131" cy="9" r="6" />
      </g>
      <g stroke="var(--tinta-arte)" strokeWidth="2" strokeLinejoin="round">
        <path d="M100 74h12" />
        <path d="M6 40h92v34H6z" fill="var(--vagao)" />
        <path d="M2 34h100l-5 7H7z" fill="var(--pedra)" />
        <path d="M14 47h14v12H14zM34 47h14v12H34zM54 47h14v12H54zM74 47h14v12H74z" fill="var(--janela)" />
        <path d="M6 66h92" strokeWidth="1.2" />
        <path d="M112 32h34v42h-34z" fill="var(--sinal)" />
        <path d="M107 26h44l-3 7h-38z" fill="var(--tinta-arte)" />
        <path d="M119 39h20v14h-20z" fill="var(--janela)" />
        <path d="M146 44h58q7 0 7 8v14h-65z" fill="var(--sinal)" />
        <path d="M160 44v22M174 44v22M190 44v22" strokeWidth="1.4" />
        <path d="M184 44V28h-4v-5h16v5h-4v16z" fill="var(--tinta-arte)" />
        <path d="M160 44q0-9 7-9t7 9z" fill="var(--latao)" />
        <circle cx="213" cy="50" r="4" fill="var(--latao)" />
        <path d="M112 66h99l3 8H112z" fill="var(--vagao)" />
        <path d="M212 70l17 14h-19z" fill="var(--pedra)" />
        <g fill="var(--pedra)">
          <circle cx="24" cy="78" r="8" /><circle cx="80" cy="78" r="8" />
          <circle cx="128" cy="75" r="11" /><circle cx="156" cy="75" r="11" /><circle cx="184" cy="78" r="8" /><circle cx="203" cy="78" r="8" />
        </g>
        <path d="M128 75h28M24 70v16M16 78h16M80 70v16M72 78h16M128 64v22M156 64v22" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** O mascote: a frente da locomotiva, com faróis no lugar dos olhos. */
export function Mascote() {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" className="mascote" aria-hidden="true">
      <g stroke="var(--tinta-fixa)" strokeWidth="2.500" strokeLinejoin="round" strokeLinecap="round">
        <path d="M19 12V5h-3V2h16v3h-3v7z" fill="var(--tinta-fixa)" />
        <circle cx="24" cy="26" r="16" fill="var(--sinal)" />
        <circle cx="24" cy="26" r="11.500" fill="#fff" />
        <path d="M20.500 22v3M27.500 22v3M19 29q5 5 10 0" fill="none" />
        <path d="M9 41h30l4 5H5z" fill="var(--latao)" />
      </g>
    </svg>
  );
}

/** Um arco repetido por toda a largura, em traço de gravura. */
export function Viaduto() {
  return (
    <svg className="viaduto" aria-hidden="true">
      <defs>
        <pattern id="arco" width="112" height="150" patternUnits="userSpaceOnUse">
          <path fillRule="evenodd" d="M0 0h112v150H0zM16 150V78a40 40 0 0 1 80 0v72z" fill="var(--pedra)" />
          <path d="M16 150V78a40 40 0 0 1 80 0v72h-13V80a30 32 0 0 0-57-12q-4 6-4 14v68z" fill="var(--sombra-pedra)" opacity=".8" />
          <g fill="none" stroke="var(--tinta-pedra)" strokeWidth="1.3">
            <path d="M16 150V78a40 40 0 0 1 80 0v72M9 150V78a47 47 0 0 1 94 0v72" />
            <path d="M0 1h112M0 14h112M0 21h112" />
            <path d="M8 1v13M24 1v13M40 1v13M56 1v13M72 1v13M88 1v13M104 1v13" opacity=".55" />
            <path d="M56 31v7M43 32.800l2.500 7M69 32.800l-2.500 7M30.500 38.500l4.500 5.500M81.500 38.500l-4.500 5.500M20.500 47l6 4.500M91.500 47l-6 4.500M13 58l7 3M99 58l-7 3M9.500 70l7.500 1M102.500 70l-7.500 1" />
            <path d="M0 84h9M103 84h9M0 96h9M103 96h9M0 108h9M103 108h9M0 120h9M103 120h9M0 132h9M103 132h9M0 144h9M103 144h9M5 84v12M107 96v12M4 108v12M108 120v12M5 132v12" opacity=".6" />
            <path d="M2 27h9M20 27h12M84 26h10M100 29h9M3 38h8M101 38h8M5 50h6M102 48h7" opacity=".5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="150" fill="url(#arco)" />
    </svg>
  );
}

export function Colinas() {
  return (
    <svg className="colinas" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 52Q180 4 380 46T760 40t440-8v88H0z" fill="var(--colina-longe)" />
      <path d="M0 84Q240 40 520 78t680-14v56H0z" fill="var(--grama)" />
    </svg>
  );
}
