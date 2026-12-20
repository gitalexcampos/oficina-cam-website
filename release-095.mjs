export const release095 = {
  en: {
    eyebrow: 'NEW IN OFICINA CAM 0.95.0',
    title: 'Both sides of a part in one project',
    intro: 'Mill a pocket on the front, then flip the part to finish the back. Keep up to 32 setups in one .ofcam file, each with its own models, stock, fixtures and operations.',
    diagram: 'The same plate in two setups. The front uses G54 and the reverse side uses G55.',
    sides: ['Front', 'Back'],
    features: [
      ['Carry work from one setup to the next', 'Share CAD sources or import a setup from another file. Compatible setups can reuse remaining stock and export together. Check the offsets and travel between setups.'],
      ['Inspect the cut beneath an edge', 'Choose dovetail, T-slot, keyhole or barrel cutters, or define a custom profile with a bearing. Turn the simulation to the side to check the material left above an undercut.'],
      ['Export for nine controllers', 'Estlcam accepts XYZ jobs with one tool per file. Check 3+1 indexing on DDCS 4.1 and Expert, or configure coolant and tool changes for LinuxCNC and FluidNC.']
    ],
    notes: 'Read the release notes',
    profiles: 'Compare controllers'
  },
  pt: {
    eyebrow: 'NOVIDADES DO OFICINA CAM 0.95.0',
    title: 'Os dois lados da peça no mesmo projeto',
    intro: 'Abra um bolsão na frente e vire a peça para dar acabamento no verso. Salve até 32 configurações no mesmo arquivo .ofcam, cada uma com seus modelos, bloco, fixadores e operações.',
    diagram: 'A mesma placa em duas configurações. A frente usa G54 e o verso usa G55.',
    sides: ['Frente', 'Verso'],
    features: [
      ['Aproveite o trabalho da etapa anterior', 'Compartilhe fontes CAD ou importe uma configuração de outro arquivo. Configurações compatíveis podem reaproveitar o material restante e gerar um só programa. Confira as origens e os deslocamentos entre elas.'],
      ['Veja o corte por baixo da borda', 'Escolha uma fresa rabo de andorinha, canal T, Keyhole ou barril, ou defina um perfil com rolamento. Gire a simulação para ver de lado o material que fica sobre o canal.'],
      ['Exporte para nove controladores', 'O Estlcam aceita trabalhos em XYZ com uma ferramenta por arquivo. Confira a indexação 3+1 no DDCS 4.1 e Expert ou configure a refrigeração e as trocas de ferramenta no LinuxCNC e no FluidNC.']
    ],
    notes: 'Ver notas da versão',
    profiles: 'Comparar controladores'
  },
  es: {
    eyebrow: 'NOVEDADES DE OFICINA CAM 0.95.0',
    title: 'Las dos caras de la pieza en un solo proyecto',
    intro: 'Fresa un bolsillo en la cara superior y da la vuelta a la pieza para acabar el reverso. Guarda hasta 32 configuraciones en un archivo .ofcam, cada una con sus modelos, bloque, fijaciones y operaciones.',
    diagram: 'La misma placa en dos configuraciones. El anverso usa G54 y el reverso usa G55.',
    sides: ['Anverso', 'Reverso'],
    features: [
      ['Aprovecha el trabajo anterior', 'Comparte fuentes CAD o importa una configuración de otro archivo. Las configuraciones compatibles permiten reutilizar el material restante y exportar un solo programa. Comprueba los orígenes y los desplazamientos entre ellas.'],
      ['Observa el corte bajo el borde', 'Usa fresas de cola de milano, ranura en T, ojo de cerradura o barril, o define un perfil con rodamiento. Gira la simulación para ver de lado el material que queda sobre la ranura.'],
      ['Exporta para nueve controladores', 'Estlcam admite trabajos en XYZ con una herramienta por archivo. Revisa el indexado 3+1 en DDCS 4.1 y Expert o configura la refrigeración y los cambios de herramienta en LinuxCNC y FluidNC.']
    ],
    notes: 'Ver notas de la versión',
    profiles: 'Comparar controladores'
  }
};

// A two-sided workpiece in local coordinates. The pockets and toolpaths differ by setup.
function workpiece(x, front, label) {
  const accent = front ? '#7fdef3' : '#c2f970';
  const pocket = front
    ? '<rect x="-64" y="-39" width="128" height="78" rx="15"/>'
    : '<circle r="41"/>';
  const paths = [0, 1, 2, 3].map(i => front
    ? `<rect x="${-57+i*8}" y="${-32+i*8}" width="${114-i*16}" height="${64-i*16}" rx="8"/>`
    : `<circle r="${34-i*8}"/>`).join('');
  return `<g transform="translate(${x} 99)">
    <g stroke="#9db9c8" stroke-width="1.2" stroke-linejoin="round">
      <path fill="#294656" d="M-117 4 15 62V90L-117 32Z"/>
      <path fill="#1a3546" d="M15 62 117 -4V24L15 90Z"/>
      <path fill="url(#setup-steel)" d="M-117 4 -15 -62 117 -4 15 62Z"/>
      <g transform="matrix(.66 .29 -.85 .55 0 0)">
        <g fill="#102732" stroke="#c9e6ee" stroke-width="2">
          <circle cx="-81" cy="-42" r="8"/><circle cx="81" cy="-42" r="8"/>
          <circle cx="-81" cy="42" r="8"/><circle cx="81" cy="42" r="8"/>
          ${pocket}
        </g>
        <g fill="none" stroke="${accent}" stroke-width="2.3">${paths}</g>
      </g>
    </g>
    <g stroke="${accent}" stroke-width="2" fill="none">
      <path d="M-117 4V-38 M-96 -5 -117 4 -93 15"/>
      <circle cx="-117" cy="4" r="3.5" fill="${accent}"/>
    </g>
    <text y="126" text-anchor="middle" fill="${accent}" font-size="20" font-weight="600">${label} · ${front ? 'G54' : 'G55'}</text>
  </g>`;
}

function setupDiagram(c) {
  return `<svg viewBox="0 0 630 260" role="img" aria-label="${c.diagram}">
    <defs>
      <linearGradient id="setup-steel" x2=".7" y2="1">
        <stop stop-color="#244357"/><stop offset="1" stop-color="#567584"/>
      </linearGradient>
      <pattern id="setup-grid" width="22" height="22" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22" stroke="#90cbeb" stroke-opacity=".11" fill="none"/>
      </pattern>
    </defs>
    <rect width="630" height="260" fill="url(#setup-grid)"/>
    ${workpiece(151, true, c.sides[0])}
    <path d="M295 113a21 21 0 1 1 8 16m-1 11V127h14" fill="none" stroke="#d6e8ef" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${workpiece(479, false, c.sides[1])}
  </svg>`;
}

export function render095(key, repo) {
  const c = release095[key];
  return `<section class="section release-095" id="whats-new" aria-labelledby="whats-new-title">
  <div class="shell setup-overview">
    <div>
      <p class="eyebrow">${c.eyebrow}</p>
      <h2 id="whats-new-title">${c.title}</h2>
      <p class="section-lead">${c.intro}</p>
      ${setupDiagram(c)}
    </div>
    <div>
      ${c.features.map(([title, text], i) => `<article><span aria-hidden="true">0${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}
      <div class="actions">
        <a class="button dark" href="${repo}/releases/tag/v0.95.0">${c.notes}</a>
        <a class="text-link" href="#controllers">${c.profiles}</a>
      </div>
    </div>
  </div>
</section>`;
}
