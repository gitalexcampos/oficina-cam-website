export const version = '0.100.2';

export const release1002 = {
  en: {
    title: 'Set up your desktop assistant',
    detail: 'In Settings → Artificial intelligence, choose a default agent, test its connection and decide which edits it can make. The built-in chat works with the local MCP server turned off.',
    example: 'Ask the agent to add clamps and enter your tool holder dimensions. Check their positions in the simulation before exporting G-code yourself.',
    guide: 'Configure access and permissions'
  },
  pt: {
    title: 'Configure o assistente no desktop',
    detail: 'Em Configurações → Inteligência artificial, escolha o agente padrão, teste a conexão e defina o que ele pode alterar. O chat interno funciona mesmo com o servidor MCP local desligado.',
    example: 'Peça ao agente para cadastrar os fixadores e as medidas do porta-ferramenta. Confira a posição de cada um na simulação antes de exportar o G-code.',
    guide: 'Configurar acesso e permissões'
  },
  es: {
    title: 'Configura tu asistente en la versión de escritorio',
    detail: 'En Configuración → Inteligencia artificial, elige el agente predeterminado, prueba la conexión y decide qué puede modificar. El chat integrado funciona incluso con el servidor MCP local desactivado.',
    example: 'Pide al agente que añada las sujeciones e introduzca las dimensiones del portaherramientas. Revisa sus posiciones en la simulación antes de exportar el código G.',
    guide: 'Configurar el acceso y los permisos'
  }
};

export const release1001 = {
  en: {
    title: '2D Roughing at multiple depths',
    detail: 'Fixed a stock history error that could block simulation and G-code export with short flutes. Recalculate the affected operation after updating. Shank and tool holder collision checks remain active.'
  },
  pt: {
    title: 'Desbaste 2D em várias camadas',
    detail: 'Corrigimos o erro de estoque que podia impedir a simulação e a exportação do G-code quando a profundidade ultrapassava o comprimento de corte da fresa. Após atualizar, recalcule a operação afetada. A proteção contra colisões da haste e do porta-ferramenta continua ativa.'
  },
  es: {
    title: 'Desbaste 2D en varias capas',
    detail: 'Corregimos un error en el historial del material que podía bloquear la simulación y la exportación del código G con fresas de longitud de corte reducida. Tras actualizar, vuelve a calcular la operación afectada. Se mantienen las comprobaciones de colisión del mango y del portaherramientas.'
  }
};

export const release100 = {
  en: {
    title: 'Ask about your setup before you cut',
    intro: 'Open AI chat in the desktop app and ask which tool each operation uses. Start in read-only mode, review proposed edits and simulate the result before machining.',
    guide: 'Set up AI chat',
    privacy: 'Chat is optional. Use a local model with Ollama or LM Studio, or connect an online service. Online providers receive your conversation and the project data the assistant reads.',
    pocket: 'Finish pocket walls in 2D Adaptive',
    detail: 'Select one pocket and keep its islands. Choose a helical entry point, then set aside material for a final pass along walls and islands. Roughing brings the floor to its specified depth.',
    example: 'Leave 0.5 mm on the wall and reserve 0.2 mm for finishing. Roughing leaves 0.7 mm, then the finishing pass removes 0.2 mm.',
    link: 'Plan a pocket',
    cards: [
      ['Pick XY zero on the part', 'Snap to a STEP vertex, an edge midpoint or a hole center. Check the axes in the preview. Z stays unchanged.', 'bloco-origem-clique'],
      ['Control the cut direction', 'Choose climb or conventional milling in 2D Contour. Eligible STEP and DXF circles can descend in a continuous ramp using G2/G3 with Z.', 'contorno-externo-rampa'],
      ['Open larger drawings and models', 'Import STL files up to 500,000 triangles and 128 MiB. DXF import also reads splines, ellipses and blocks.', 'novidades']
    ],
    posts: 'ADTECH 4646 and SZGH 1000 are editable examples for G54 with one tool per file. Both still need testing on physical machines.',
    languages: 'Choose English, Portuguese, Spanish, German, Italian, French, Russian, Turkish or Polish. Eight illustrated manuals are available, including Polish.',
    downloads: 'The desktop app includes the SolidCraft link, AI chat and MCP. Choose the installer for your system and check its SHA-256 against the release files.'
  },
  pt: {
    title: 'Revise a usinagem com o chat de IA',
    intro: 'No app para computador, pergunte qual fresa cada operação usa. A conversa começa em modo de leitura. Você pode revisar as alterações propostas e simular o resultado antes de usinar.',
    guide: 'Configurar o chat de IA',
    privacy: 'O chat é opcional. Use um modelo local com Ollama ou LM Studio ou conecte um serviço online. O provedor online recebe a conversa e os dados do projeto que o assistente consultar.',
    pocket: 'Acabamento de paredes no Adaptativo 2D',
    detail: 'Selecione um bolsão e preserve as ilhas. Escolha o ponto de entrada em hélice e reserve material para a passada final nas paredes e ilhas. O piso já chega à profundidade definida no desbaste.',
    example: 'Com 0,5 mm de sobremetal final e 0,2 mm de reserva, o desbaste deixa 0,7 mm na parede. O acabamento retira 0,2 mm.',
    link: 'Programar um bolsão',
    cards: [
      ['Zero XY direto na peça', 'Clique em um vértice STEP, no meio de uma aresta ou no centro de um furo. Confira os eixos na prévia. O zero em Z permanece igual.', 'bloco-origem-clique'],
      ['Sentido de corte no Contorno 2D', 'Escolha entre corte concordante e discordante. Em círculos compatíveis de STEP e DXF, a rampa contínua pode usar G2/G3 com Z.', 'contorno-externo-rampa'],
      ['Importação de STL e DXF', 'Abra arquivos STL de até 500 mil triângulos e 128 MiB. A importação de DXF também reconhece splines, elipses e blocos.', 'novidades']
    ],
    posts: 'ADTECH 4646 e SZGH 1000 são exemplos editáveis para G54 com uma ferramenta por arquivo. Ambos ainda precisam de validação em máquinas físicas.',
    languages: 'Escolha português, inglês, espanhol, alemão, italiano, francês, russo, turco ou polonês. Há manuais ilustrados em oito idiomas, incluindo polonês.',
    downloads: 'A versão para computador inclui integração com o SolidCraft, chat de IA e MCP. Escolha o instalador do seu sistema e confira o SHA-256 nos arquivos da versão.'
  },
  es: {
    title: 'Revisa el mecanizado con el chat de IA',
    intro: 'En la aplicación de escritorio, pregunta qué fresa usa cada operación. La conversación empieza en modo de lectura. Puedes revisar los cambios propuestos y simular el resultado antes de mecanizar.',
    guide: 'Configurar el chat de IA',
    privacy: 'El chat es opcional. Usa un modelo local con Ollama o LM Studio o conecta un servicio en línea. El proveedor en línea recibe la conversación y los datos del proyecto que consulte el asistente.',
    pocket: 'Acabado de paredes en el Adaptativo 2D',
    detail: 'Selecciona una cavidad y conserva sus islas. Elige el punto de entrada helicoidal y reserva material para una pasada final en paredes e islas. El desbaste ya deja el fondo a la profundidad indicada.',
    example: 'Con un sobremetal final de 0,5 mm y una reserva de 0,2 mm, el desbaste deja 0,7 mm en la pared. El acabado retira 0,2 mm.',
    link: 'Programar una cavidad',
    cards: [
      ['Cero XY en la pieza', 'Selecciona un vértice STEP, el punto medio de una arista o el centro de un agujero. Comprueba los ejes en la vista previa. El cero Z se mantiene.', 'bloco-origem-clique'],
      ['Sentido de corte en Contorno 2D', 'Elige fresado en concordancia o en oposición. En círculos compatibles de STEP y DXF, la rampa continua puede usar G2/G3 con Z.', 'contorno-externo-rampa'],
      ['Importación de STL y DXF', 'Abre archivos STL de hasta 500 000 triángulos y 128 MiB. La importación de DXF también reconoce splines, elipses y bloques.', 'novidades']
    ],
    posts: 'ADTECH 4646 y SZGH 1000 son ejemplos editables para G54 con una herramienta por archivo. Ambos requieren validación en máquinas físicas.',
    languages: 'Elige español, inglés, portugués, alemán, italiano, francés, ruso, turco o polaco. Hay manuales ilustrados en ocho idiomas, incluido el polaco.',
    downloads: 'La versión de escritorio incluye la integración con SolidCraft, el chat de IA y MCP. Elige el instalador de tu sistema y comprueba su SHA-256 en los archivos de la versión.'
  }
};
