export const version = '0.97.0';

export const release097 = {
  en: {
    title: 'Try your Fusion post in Oficina CAM',
    intro: 'Import a compatible .cps file, adjust its properties and compare G-code side by side. The script runs locally. Oficina CAM checks the output and flags commands it cannot verify. CPS support is experimental.',
    explore: 'Test a .cps file',
    caption: 'UCCNC example · the same arcs with and without line numbers',
    alt: 'Post-processor library showing G2 and G3 moves before and after enabling line numbers',
    highlights: [
      ['Choose how to retract', 'Start with Clearance Height relative to the work zero. Compatible XYZ posts also offer G53 or G28. Check the machine reference, return position and fixture clearance before cutting.', 'Compare retract methods', 'pos-editor-retracoes'],
      ['Tool changes in Estlcam', 'The native Estlcam post adds optional M6 tool changes and auxiliary outputs. For a dovetail slot, check that the head is completely clear at the M00 pause before raising Z.', 'Set up native Estlcam', 'gcode-estlcam'],
      ['Control where the cutter meets the part', 'Pick lead-in and lead-out points for individual pockets. Tune tangents and radii, choose pocket or layer order in 2D and 3D roughing, and check the links in simulation.', 'Plan entries and exits', 'operacoes-ligacoes']
    ],
    compatibility: 'XYZ profiles tested with Estlcam, UCCNC, Mach3Mill and GRBL posts, revision 44253. Compatible XY arcs are optional. Verify the program on your controller.',
    matrix: 'Check CPS compatibility',
    feature: ['Custom post-processors', 'Create an .ofpost profile visually or import a compatible Fusion .cps script. Test a sample and compare the output before exporting.'],
    faq: 'Oficina CAM has ten native XYZ posts. GRBL 1.1 uses one tool per file. Estlcam also defaults to one tool and offers experimental M6 tool changes. Mach3, Mach4, LinuxCNC, FluidNC, DDCS 3.1 and MASSO G3 support indexed and continuous A-axis motion. DDCS 4.1 and DDCS Expert support indexing only. FANUC and SINUMERIK are editable XYZ examples. UCCNC is available through a compatible .cps file.',
    read: 'Read the 0.97.0 manual',
    strategies: {
      contours2d: 'Clear one pocket at a time or cut by layer. Set entry and exit points per pocket. A flat STEP floor supplies the profile, depth and islands.',
      adaptive3d: 'Rough by pocket or layer. Choose standard, adaptive, trochoidal or automatic clearing and check helical entries and exits in simulation.',
      parallel: 'Sweep a relief at any angle. On supported STEP faces, check cutter contact against CAD geometry. Join nearby passes where the tool has clearance.',
      scallop: 'Use variable spacing on gentle curves to target a cusp height. Inspect coverage near boundaries and adjust where closed passes meet.'
    }
  },
  pt: {
    title: 'Teste seu pós do Fusion no Oficina CAM',
    intro: 'Importe um arquivo .cps compatível, ajuste as propriedades e compare o G-code lado a lado. O script roda localmente. O Oficina CAM confere a saída e sinaliza os comandos que não consegue verificar. O suporte a CPS é experimental.',
    explore: 'Testar um arquivo .cps',
    caption: 'Exemplo UCCNC · os mesmos arcos com e sem numeração de linhas',
    alt: 'Biblioteca de pós-processadores com movimentos G2 e G3 antes e depois de ativar a numeração das linhas',
    highlights: [
      ['Escolha como retrair a fresa', 'Comece pela altura de segurança em relação ao zero da peça. Pós XYZ compatíveis também oferecem G53 ou G28. Confira a referência da máquina, a posição de retorno e a folga dos fixadores.', 'Comparar retrações', 'pos-editor-retracoes'],
      ['Troca de ferramenta no Estlcam', 'O pós nativo do Estlcam ganhou troca opcional com M6 e saídas auxiliares. Em um canal rabo de andorinha, confira na pausa M00 se a cabeça da fresa saiu por completo antes de subir o Z.', 'Configurar o Estlcam nativo', 'gcode-estlcam'],
      ['Defina onde a fresa toca a peça', 'Marque a entrada e a saída de cada cavidade. Ajuste tangentes e raios, escolha a ordem por cavidade ou por camada nos desbastes 2D e 3D e confira as ligações na simulação.', 'Planejar entradas e saídas', 'operacoes-ligacoes']
    ],
    compatibility: 'Perfis XYZ testados com os pós Estlcam, UCCNC, Mach3Mill e GRBL na revisão 44253. Os arcos XY compatíveis são opcionais. Confira o programa no seu controlador.',
    matrix: 'Conferir compatibilidade CPS',
    feature: ['Pós-processadores personalizados', 'Crie um perfil .ofpost no editor visual ou importe um script .cps compatível do Fusion. Teste um exemplo e compare os resultados antes de exportar.'],
    faq: 'O Oficina CAM tem dez pós nativos para XYZ. O GRBL 1.1 usa uma ferramenta por arquivo. O Estlcam também começa com uma ferramenta e oferece troca experimental com M6. Mach3, Mach4, LinuxCNC, FluidNC, DDCS 3.1 e MASSO G3 aceitam eixo A indexado e contínuo. DDCS 4.1 e DDCS Expert aceitam apenas indexação. FANUC e SINUMERIK são exemplos XYZ editáveis. Para o UCCNC, importe um .cps compatível.',
    read: 'Consultar o manual da 0.97.0',
    strategies: {
      contours2d: 'Desbaste por cavidade ou por camada e defina a entrada e a saída de cada bolsão. No STEP, selecione um fundo plano para obter o contorno, a profundidade e as ilhas.',
      adaptive3d: 'Desbaste por cavidade ou por camada. Escolha a estratégia comum, adaptativa, trocoidal ou automática e confira as entradas em hélice e as saídas na simulação.',
      parallel: 'Acabe relevos em qualquer ângulo. Em faces STEP compatíveis, o contato da fresa é conferido na geometria CAD. Una passadas próximas onde houver folga.',
      scallop: 'Varie o espaçamento nas curvas suaves para buscar a altura de crista desejada. Confira a cobertura junto às bordas e ajuste a emenda das passadas fechadas.'
    }
  },
  es: {
    title: 'Prueba tu posprocesador de Fusion en Oficina CAM',
    intro: 'Importa un archivo .cps compatible, ajusta sus propiedades y compara el código G en dos columnas. El script se ejecuta en tu equipo. Oficina CAM revisa el resultado y señala las instrucciones que no puede verificar. La compatibilidad con CPS es experimental.',
    explore: 'Probar un archivo .cps',
    caption: 'Ejemplo de UCCNC · los mismos arcos con y sin numeración de líneas',
    alt: 'Biblioteca de posprocesadores con movimientos G2 y G3 antes y después de activar la numeración de líneas',
    highlights: [
      ['Elige cómo retirar la fresa', 'Empieza con la altura de seguridad respecto al cero de la pieza. Los posprocesadores XYZ compatibles también ofrecen G53 o G28. Comprueba la referencia de la máquina, la posición de retorno y la distancia a las mordazas.', 'Comparar métodos de retirada', 'pos-editor-retracoes'],
      ['Cambio de herramienta en Estlcam', 'El posprocesador nativo de Estlcam incorpora el cambio opcional con M6 y salidas auxiliares. En una ranura de cola de milano, comprueba en la pausa M00 que la cabeza haya salido por completo antes de elevar Z.', 'Configurar Estlcam nativo', 'gcode-estlcam'],
      ['Define dónde toca la pieza la fresa', 'Marca la entrada y la salida de cada cavidad. Ajusta tangentes y radios, elige el orden por cavidad o por capa en los desbastes 2D y 3D y comprueba los enlaces en la simulación.', 'Planificar entradas y salidas', 'operacoes-ligacoes']
    ],
    compatibility: 'Perfiles XYZ probados con los posprocesadores Estlcam, UCCNC, Mach3Mill y GRBL de la revisión 44253. Los arcos XY compatibles son opcionales. Comprueba el programa en tu controlador.',
    matrix: 'Consultar compatibilidad con CPS',
    feature: ['Posprocesadores personalizados', 'Crea un perfil .ofpost con el editor visual o importa un script .cps compatible de Fusion. Prueba un ejemplo y compara el resultado antes de exportar.'],
    faq: 'Oficina CAM cuenta con diez posprocesadores nativos para XYZ. GRBL 1.1 usa una herramienta por archivo. Estlcam también empieza con una herramienta y ofrece el cambio experimental con M6. Mach3, Mach4, LinuxCNC, FluidNC, DDCS 3.1 y MASSO G3 admiten el eje A indexado y continuo. DDCS 4.1 y DDCS Expert solo permiten indexación. FANUC y SINUMERIK son ejemplos XYZ editables. Para UCCNC, importa un .cps compatible.',
    read: 'Consultar el manual de la versión 0.97.0',
    strategies: {
      contours2d: 'Desbasta por cavidad o por capa y marca la entrada y la salida de cada cajera. Selecciona un fondo plano STEP para obtener el contorno, la profundidad y las islas.',
      adaptive3d: 'Desbasta por cavidad o por capa. Elige el desbaste convencional, adaptativo, trocoidal o automático y comprueba las entradas helicoidales y las salidas en la simulación.',
      parallel: 'Acaba relieves en cualquier ángulo. En caras STEP compatibles, se comprueba el contacto de la fresa con la geometría CAD. Une pasadas cercanas donde haya espacio.',
      scallop: 'Varía la separación en las curvas suaves para alcanzar la altura de cresta deseada. Revisa la cobertura junto a los bordes y ajusta la unión de las pasadas cerradas.'
    }
  }
};
