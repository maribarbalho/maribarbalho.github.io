// Projetos do portfólio. Fontes: READMEs dos repositórios, telas dos
// relatórios públicos do Power BI e o portfólio anterior.
// Regra: não inventar resultados. O que ainda não está documentado
// fica em `pending`, exibido no site como placeholder identificado.
//
// Este arquivo não importa imagens (é lido também pelo react-router.config.ts).
// As capturas ficam em app/assets/projects/<chave>-{800,1600}.webp.

export type Shot = { key: string; caption: string };
export type Kpi = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  /**
   * Trilha na home: "bi" (padrão) entra no carrossel de destaques; "data" e "ml"
   * entram na seção "Além do BI".
   */
  track?: "bi" | "data" | "ml";
  /** Formato da entrega, exibido como selo nos cards de "Além do BI". */
  format?: string;
  year?: string;
  tools: string[];
  /** Frase curta para o card. */
  teaser: string;
  /** Captura de capa (chave da imagem) ou null quando ainda não há captura. */
  cover: string | null;
  links: { powerbi?: string; github?: string; demo?: string };
  /**
   * Relatório incorporado (iframe) na página do case. Por padrão usa links.powerbi;
   * uma URL própria abre numa página específica; false desliga a incorporação.
   */
  embed?: string | false;
  context?: string;
  questions?: string[];
  method?: string[];
  kpis?: { items: Kpi[]; note: string };
  shots?: Shot[];
  insights?: string[];
  challenges?: { title: string; text: string }[];
  /** Extensão do case com um modelo de machine learning (repositório e app próprios). */
  model?: {
    title: string;
    lead: string;
    kpis: Kpi[];
    findings: string[];
    tools: string[];
    links: { github: string; demo?: string };
  };
  /** Blocos ainda sem documentação, exibidos como placeholder. */
  pending?: string[];
  disclaimer?: string;
};

// Ordem de exibição no site (a ordem do array abaixo não importa).
const ORDER = [
  "gta6-search-mode-brasil",
  "logistics-performance-analytics",
  "finance-flow-analytics",
  "pix-no-brasil-3d",
  "analise-obesidade",
  "dashboard-vendas-power-bi",
  "operacoes-de-credito",
  // Além do BI (track "data" ou "ml")
  "pnad-covid-analytics",
  "acidentes-rodovias-federais",
  "match-candidatos-vagas",
  "dashboard-rh",
  // Oculto temporariamente (em ajuste). Para voltar, é só descomentar:
  // "dashboard-vendas-streamlit",
];

const all: Project[] = [
  {
    slug: "pix-no-brasil-3d",
    title: "Pix no Brasil em 3D",
    category: "Business Intelligence · Meios de pagamento",
    tools: ["Power BI", "DAX", "Python", "TypeScript", "Three.js", "Modelagem dimensional", "PBIP / TMDL"],
    teaser:
      "Os dados abertos do Pix viram uma cidade: cada região é um bairro, cada estado é um prédio e a altura mostra quantas transações aconteceram no mês, de nov/2020 a nov/2026.",
    cover: "pix-cidade",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiOGZkMGM4Y2ItM2ViNS00ZmNjLTk2ZjctOGMwN2YzMmQxMWFjIiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9",
      github: "https://github.com/maribarbalho/pix-no-brasil-3d",
    },
    context:
      "Os dados abertos do Pix vêm em duas bases com recortes diferentes: uma traz município e perfil de quem paga e de quem recebe; a outra traz a natureza da transação (P2P, P2B, B2B) por região. O desafio foi juntar as duas sem dupla contagem e contar a evolução do Pix de forma visual, sem distorcer os números. Dados reais e públicos do Banco Central (API Olinda) e do IBGE (Projeções da População, revisão 2024), sem nenhum valor estimado ou preenchido.",
    questions: [
      "Quantas transações e quanto dinheiro o Pix movimentou em cada mês?",
      "Quais estados usam mais Pix por habitante?",
      "Quem paga quem: pessoas para pessoas, pessoas para empresas ou empresas entre si?",
      "Como cada região evoluiu em 12 meses?",
    ],
    method: [
      "Coleta incremental da API Olinda (BCB) e das projeções do IBGE em Python, com log de URL, horário, linhas e hash de cada arquivo.",
      "Camadas bronze, silver e gold: consolidação por UF e mês, reconciliação dos totais mensais e 12 verificações de qualidade com análise exploratória.",
      "Modelo estrela com fatos em granularidades diferentes (UF × mês, natureza × região × mês, Brasil × mês e UF × ano).",
      "DAX para mês de referência dinâmico, troca de fonte conforme o filtro, ranking, crescimento em 12 meses, cores por medida e textos que mudam com o filtro.",
      "Visual personalizado do Power BI em TypeScript e Three.js: maquete 3D com play e slider de meses, seleção cruzada, tooltips, teclado e alto contraste.",
      "Projeto em PBIP/PBIR e TMDL, com páginas Cidade do Pix e Modo executivo e cinco páginas de dica com a metodologia de cada número.",
    ],
    kpis: {
      items: [
        { value: "7,28 bi", label: "Transações no mês" },
        { value: "R$ 3,26 tri", label: "Valor movimentado" },
        { value: "R$ 448", label: "Ticket médio" },
        { value: "29,3", label: "Pix por habitante (pagadores pessoa física)" },
        { value: "+12,6%", label: "Crescimento em 12 meses (quantidade)" },
        { value: "46,3%", label: "Participação de pessoa → empresa (P2B) na quantidade" },
      ],
      note: "Referência: nov/2026, sem filtros. Sem filtro, os totais vêm da base de estatísticas do BCB; com filtro de região, UF ou perfil, vêm da base por município na visão do pagador. O Pix por habitante usa só pagadores pessoa física.",
    },
    shots: [
      { key: "pix-cidade", caption: "Cidade do Pix: maquete 3D com play e filtros de região e de quem paga" },
      { key: "pix-cidade-3d", caption: "Maquete 3D em nov/2026: a altura do prédio é a quantidade de transações e a cor é o Pix por habitante" },
      { key: "pix-executivo", caption: "Modo executivo" },
    ],
    insights: [
      "Em nov/2026, o Pix teve 7,28 bilhões de transações e movimentou R$ 3,26 trilhões, com alta de 12,6% na quantidade em 12 meses.",
      "Pagamentos de pessoas para empresas (P2B) já são 46,3% da quantidade de transações.",
      "O Sudeste concentra a maior quantidade (3,03 bi), mas o maior uso por habitante está no Norte: Roraima lidera com 48,0 Pix por habitante no mês.",
      "O Sul teve a maior alta em 12 meses entre as regiões: +32,6%.",
    ],
    challenges: [
      {
        title: "Dupla contagem geográfica",
        text: "Pagador e recebedor contam a mesma transação. Somar as duas visões dobraria o volume, então prédios, regiões e rankings usam só a visão do pagador.",
      },
      {
        title: "Duas bases que não fecham 100%",
        text: "Em 69 de 73 meses, a soma por município bate com o total nacional (diferença abaixo de 0,1%). Em 4 meses fica de 3% a 6% abaixo; os dados ficaram como publicados, com aviso no tooltip e na leitura do mês.",
      },
      {
        title: "Natureza só por região",
        text: "O BCB não publica P2P, P2B e B2B por estado nem por perfil. O bloco \"Quem paga quem\" responde ao filtro de região, mas não ao de perfil, e isso está dito na dica do visual.",
      },
      {
        title: "Animação sem travar o relatório",
        text: "O play roda dentro do visual 3D. Só ao pausar ou soltar o slider o mês vira filtro da página, e durante o play esse filtro é enviado no máximo uma vez por segundo.",
      },
    ],
    disclaimer:
      "Dados abertos do Banco Central do Brasil (Estatísticas do Pix, licença ODbL) e do IBGE (Projeções da População, revisão 2024), de nov/2020 a nov/2026.",
  },
  {
    slug: "gta6-search-mode-brasil",
    title: "GTA VI Search Mode · Brasil",
    category: "Business Intelligence · Entretenimento",
    tools: ["Power BI", "Power Query (M)", "DAX", "Modelagem dimensional", "PBIP / TMDL"],
    teaser:
      "O interesse do Brasil por GTA VI, do primeiro trailer à estreia, medido com dados públicos do Google Trends, da Wikipédia, do YouTube e do calendário oficial da Rockstar Games.",
    cover: "gta-home",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiN2VjNDY3OTgtMmMwMS00ZDRmLWJlNzQtYjg5M2RiZjVmYmZhIiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9",
      github: "https://github.com/maribarbalho/gta6-search-mode-brasil",
    },
    context:
      "Lançamentos muito aguardados geram picos de atenção, mas é difícil comparar esses picos entre si e entender o que o público procura em cada momento. O desafio foi juntar fontes públicas com escalas, granularidades e fusos diferentes, padronizá-las num modelo único e construir uma análise sem exageros causais, do primeiro trailer (dez/2023) às semanas seguintes à estreia (nov/2026).",
    questions: [
      "Qual foi o tamanho da semana da estreia em comparação com os trailers e com o maior pico anterior?",
      "Por quanto tempo a atenção se manteve depois da estreia?",
      "O assunto das buscas mudou de \"quando sai e quanto custa\" para \"como se joga\"?",
      "Como a busca no Google e a leitura na Wikipédia variaram em torno de cada marco oficial da campanha?",
      "Quais estados mais buscaram o jogo antes e depois da estreia?",
    ],
    method: [
      "Coleta de dados públicos (Google Trends, Wikimedia Pageviews API, YouTube e Rockstar Newswire), com a URL de origem registrada em cada linha.",
      "Power Query: leitura de CSV em UTF-8, tipagem, tabela de datas e uma regra de classificação dos termos de busca por palavras-chave.",
      "Modelo dimensional enxuto: 9 tabelas de dados, 8 relacionamentos e 81 medidas DAX em pastas, sem tabelas de data automáticas.",
      "DAX para índices semanais, múltiplos, janelas móveis em torno de eventos, rankings com RANKX/TOPN e textos e cartões que reagem aos filtros.",
      "Tema próprio, navegação por botões, filtros sincronizados, três tooltips de página e projeto em PBIP/PBIR e TMDL.",
      "Auditoria de dados, filtros e UX/UI com 17 achados classificados por severidade, todos tratados.",
    ],
    kpis: {
      items: [
        { value: "4,76×", label: "Semana da estreia sobre o maior pico anterior" },
        { value: "28,7×", label: "Pico sobre a média semanal do período" },
        { value: "11 / 7", label: "Índice de busca nas semanas dos trailers 1 e 2" },
        { value: "375.494", label: "Leituras do artigo na Wikipédia em português" },
        { value: "664 mi", label: "Visualizações dos 5 vídeos oficiais no YouTube" },
        { value: "14 de 25", label: "Termos em alta após a estreia sobre personagens, lugares e missões (antes: 2)" },
      ],
      note: "Todo o histórico, sem filtros; coleta em 08/12/2026. O Google Trends publica índices relativos de 0 a 100 (100 = semana da estreia), não volumes de busca, e consultas diferentes não são somadas nem comparadas entre si.",
    },
    shots: [
      { key: "gta-visao-geral", caption: "Visão geral" },
      { key: "gta-buscas", caption: "Termos em alta e mudança de tema" },
      { key: "gta-jornada", caption: "Jornada até a estreia" },
      { key: "gta-posts", caption: "Busca e leitura em torno de cada post oficial" },
    ],
    insights: [
      "Na semana da estreia (15 a 21/11/2026), a busca chegou a 4,76 vezes o maior pico anterior: nenhum trailer chegou perto.",
      "A atenção não caiu de uma vez: a semana seguinte à estreia ainda marcou 64 no índice.",
      "O assunto das buscas mudou de comprar para jogar: depois da estreia, 14 dos 25 termos em alta eram sobre personagens, lugares e missões, contra 2 de 25 antes.",
      "Na Wikipédia, os 7 dias da estreia somaram 43.032 leituras, mais que as janelas dos trailers 1 (14.656) e 2 (12.812).",
    ],
    challenges: [
      {
        title: "Escalas relativas do Google Trends",
        text: "Cada consulta reescala os dados de 0 a 100, e uma nova coleta mudou semanas antigas em 1 a 2 pontos. O histórico usa uma única consulta, consultas diferentes nunca dividem o mesmo eixo e valores \"<1\" viram 0,5 nas médias para não inflar o múltiplo do pico.",
      },
      {
        title: "Datas e fusos",
        text: "Os posts da Rockstar saem no horário dos EUA e a Wikipédia registra em UTC. A janela de leitura de cada post vai do dia anterior até 5 dias depois, para cobrir a diferença.",
      },
      {
        title: "Posts complementares",
        text: "Uma coluna calculada liga cada post publicado junto de um marco principal a esse marco, e os rankings deixam esses posts de fora para não disputarem com ele.",
      },
      {
        title: "Interatividade além do nativo",
        text: "O Power BI só tem hover em botões e formas: os cartões usam um botão transparente por cima para ganhar hover, e os textos de contexto mudam de cor quando há filtro ativo.",
      },
    ],
    disclaimer:
      "Projeto independente, de estudo e portfólio, sem vínculo com a Rockstar Games ou a Take-Two Interactive. Grand Theft Auto e as marcas relacionadas pertencem aos seus titulares. Dados públicos coletados em 08/12/2026.",
  },
  {
    slug: "finance-flow-analytics",
    title: "Finance Flow",
    category: "Business Intelligence · Finanças",
    tools: ["Power BI", "Power Query (M)", "DAX", "Modelagem dimensional"],
    teaser:
      "Recebimentos e pagamentos transformados em análises de movimentação, concentração por clientes e fornecedores, tendências e pontualidade.",
    cover: "finance-panorama",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiNTViMTZlYzktNDZmZS00NzMyLTk5YTktNDc2Y2FkNWQwMDQxIiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9",
      github: "https://github.com/maribarbalho/finance-flow-analytics",
    },
    context:
      "Acompanhar o volume de entradas e saídas financeiras, comparar períodos, identificar concentração por clientes e fornecedores e investigar movimentações registradas após o vencimento. O case integra duas tabelas de movimentação e os cadastros de apoio em um modelo dimensional, com foco na clareza da definição das métricas.",
    questions: [
      "Quanto entrou e quanto saiu em cada período, e qual a proporção entre saídas e entradas?",
      "Como as movimentações evoluíram entre 2018 e 2019?",
      "Quão concentrados estão os recebimentos em poucos clientes e os pagamentos em poucos fornecedores?",
      "Com que frequência e por quanto tempo as movimentações acontecem após o vencimento?",
    ],
    method: [
      "Ingestão de uma base em Excel com cinco abas (clientes, fornecedores, bancos, pagamentos e recebimentos) no Power Query, com atributos e flags de qualidade.",
      "Modelo dimensional com duas tabelas fato (recebimentos e pagamentos) e dimensões de calendário, cliente, fornecedor e conta bancária; relacionamentos inativos para análises por emissão e vencimento.",
      "Medidas DAX para valores, rankings, participação, acumulados, comparação entre anos e indicadores de atraso.",
      "Seis páginas (Home, Panorama Financeiro, Evolução & Tendências, Recebimentos, Pagamentos e Prazos & Diagnóstico), com navegação lateral, filtros contextuais e sete tooltips personalizados.",
    ],
    kpis: {
      items: [
        { value: "R$ 59,37 mi", label: "Valor recebido" },
        { value: "R$ 24,02 mi", label: "Valor pago" },
        { value: "R$ 35,36 mi", label: "Movimentação líquida (entradas − saídas)" },
        { value: "40,45%", label: "Saídas sobre entradas" },
        { value: "71,90%", label: "Concentração dos 5 maiores clientes" },
        { value: "24,00%", label: "Recebimentos após o vencimento" },
      ],
      note: "Base didática de 2018–2019, sem filtros. A movimentação líquida é a diferença entre recebimentos e pagamentos registrados e não equivale a lucro contábil ou saldo bancário.",
    },
    shots: [
      { key: "finance-panorama", caption: "Panorama Financeiro" },
      { key: "finance-evolucao", caption: "Evolução & Tendências" },
      { key: "finance-recebimentos", caption: "Inteligência de Recebimentos" },
      { key: "finance-pagamentos", caption: "Inteligência de Pagamentos" },
      { key: "finance-prazos", caption: "Prazos & Diagnóstico" },
    ],
    insights: [
      "As entradas superaram as saídas em R$ 35,36 milhões, e nenhum mês teve pagamentos maiores que recebimentos.",
      "Os pagamentos representam 40,45% das entradas registradas.",
      "Os 5 maiores clientes concentram 71,90% do valor recebido, o que indica dependência de poucos pagadores.",
      "24% dos recebimentos e 15,34% dos pagamentos foram registrados após o vencimento.",
    ],
    disclaimer:
      "Projeto educacional do curso Power BI e Análise de Dados com IA (Senai). Os indicadores representam apenas a base didática e não são resultados financeiros de uma empresa real.",
  },
  {
    slug: "logistics-performance-analytics",
    title: "Logistics Performance Analytics",
    category: "Business Intelligence · Logística",
    tools: ["Power BI", "Power Query (M)", "DAX", "Modelagem dimensional"],
    teaser:
      "Dados de entregas, frota, produtos e atendimento integrados em um relatório de sete páginas para encontrar gargalos operacionais.",
    cover: "logistics-executiva",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiNDI4MjMzNGQtMTk0Mi00NjM4LWE2NzktNjdlYzI3NzYxMjMyIiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9",
      github: "https://github.com/maribarbalho/logistics-performance-analytics",
    },
    context:
      "Em uma operação logística, informações sobre entregas, parceiros, veículos, custos, produtos e reclamações ficam espalhadas em várias fontes. O desafio foi organizar esses dados, construir indicadores consistentes e criar uma experiência de análise que ajudasse a identificar gargalos.",
    questions: [
      "Onde estão os principais atrasos e quais transportadoras merecem atenção?",
      "Como se distribuem os custos de abastecimento e manutenção da frota?",
      "Quais produtos e categorias concentram mais movimentações ou devoluções?",
      "Por que os clientes procuram o atendimento e como isso se relaciona com as avaliações?",
    ],
    method: [
      "Integração de fontes em CSV, Excel, JSON e XML.",
      "ETL no Power Query: tipagem, deduplicação, padronização e correção de escala dos valores monetários.",
      "Modelo dimensional com fatos e dimensões, com atenção a relacionamentos e granularidade.",
      "Medidas em DAX para taxas, médias, contagens distintas e contexto de filtro.",
      "Sete páginas: Home, Visão Executiva, Performance de Entregas, Rastreamento, Transportadoras & Frota, Produtos e Experiência do Cliente.",
    ],
    kpis: {
      items: [
        { value: "5.500", label: "Entregas únicas" },
        { value: "55,0%", label: "Pontualidade das entregas concluídas" },
        { value: "R$ 27,50 mi", label: "Frete total" },
        { value: "900", label: "Chamados de atendimento" },
        { value: "49,1%", label: "Taxa de avaliação do atendimento" },
        { value: "−46,4", label: "NPS dos atendimentos avaliados" },
      ],
      note: "Base simulada para fins de portfólio. A pontualidade considera 4.922 entregas concluídas e avaliáveis; o NPS considera apenas chamados com nota.",
    },
    shots: [
      { key: "logistics-executiva", caption: "Visão Executiva" },
      { key: "logistics-entregas", caption: "Performance de Entregas" },
      { key: "logistics-rastreamento", caption: "Rastreamento" },
      { key: "logistics-home", caption: "Home e navegação" },
    ],
    challenges: [
      {
        title: "Deduplicação e qualidade dos fretes",
        text: "A base de entregas tinha registros duplicados e diferenças de representação decimal. O tratamento no Power Query resultou em 5.500 entregas únicas e corrigiu a escala dos valores.",
      },
      {
        title: "Geolocalização do rastreamento",
        text: "As coordenadas foram convertidas para números decimais, e pontos geograficamente suspeitos foram sinalizados, preservando o dado original.",
      },
      {
        title: "Duplicidade gerada por JSON aninhado",
        text: "A expansão das interações do SAC repetia linhas e inflava a contagem de avaliações. A medida passou a contar IDs distintos com avaliação não nula.",
      },
    ],
    disclaimer: "Projeto educacional e de portfólio. Todos os dados, empresas e valores são fictícios.",
  },
  {
    slug: "dashboard-vendas-power-bi",
    title: "Visão Geral de Vendas",
    category: "Business Intelligence · Comercial",
    tools: ["Power BI", "DAX"],
    teaser:
      "Faturamento, volume, ticket médio e itens vendidos por período, grupo de produtos, gerente e equipe de vendas.",
    cover: "vendas",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiNzc2YzE3NWItY2NmZi00Y2MyLTk5OGYtMDE3MzQ3MmRlM2RhIiwidCI6Ijg5NmI3ZjkyLTgyZDItNDc3Ny1hYTQwLThiNjEyZWY2MWJmNCJ9",
    },
    method: [
      "Indicadores de faturamento, quantidade de vendas, ticket médio e itens vendidos.",
      "Filtros por ano, mês, grupo de produtos e canal da equipe de vendas (atacadistas, varejo e web).",
      "Matriz hierárquica por gerente e vendedor e comparativo de ticket médio por grupo de produtos.",
    ],
    shots: [{ key: "vendas", caption: "Visão geral de vendas" }],
    pending: ["Contexto e problema de negócio", "Origem dos dados", "Principais insights"],
  },
  {
    slug: "dashboard-rh",
    title: "People Analytics",
    category: "People Analytics · Python",
    track: "data",
    format: "App em Streamlit",
    tools: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly", "pytest"],
    teaser:
      "Turnover, custo da folha, equidade salarial ajustada e desempenho × salário numa base de 494 funcionários: os riscos não estavam onde o turnover sugeria.",
    cover: "rh-visao",
    links: {
      demo: "https://people-analytics-rh.streamlit.app/",
      github: "https://github.com/maribarbalho/dashboard-rh",
    },
    embed: false,
    context:
      "Evolução de um dashboard de RH feito em curso, com base fictícia de 494 funcionários (2000 a 2018). A primeira versão era descritiva, calculava idade e tempo de casa até a data de hoje e exibia um ranking de salários com nomes. Esta responde a perguntas de gestão de pessoas com métodos adequados e sem expor ninguém.",
    questions: [
      "Quanto a empresa perde de pessoas por ano, e em quais áreas e níveis?",
      "Quanto custa a folha, somando impostos, benefícios, VT e VR?",
      "Mulheres e homens no mesmo cargo ganham o mesmo?",
      "A avaliação de desempenho se reflete no salário? Qual é o risco das férias acumuladas?",
    ],
    method: [
      "Data de referência no fim da base (31/12/2018), e não a data de hoje, para idade e tempo de casa.",
      "Turnover anual por headcount médio; custo mensal por componente; passivo de férias como estimativa de referência.",
      "Equidade: diferença bruta e ajustada por regressão de log(salário) com nível, área, tempo de casa e idade, com intervalo por bootstrap.",
      "Desempenho: correlação de Spearman entre avaliação e salário dentro de cada nível. Nome, endereço e foto ficam fora das análises e do CSV.",
    ],
    kpis: {
      items: [
        { value: "1,8%", label: "Turnover anual médio" },
        { value: "R$ 3,98 mi", label: "Custo mensal dos ativos" },
        { value: "+6,9%", label: "Salário feminino ajustado (IC 95%: +2,7% a +11,3%)" },
        { value: "52%", label: "Ativos com mais de 30 dias de férias acumuladas" },
      ],
      note: "Base fictícia de material de curso: os números demonstram o método e não descrevem uma empresa real.",
    },
    shots: [
      { key: "rh-visao", caption: "Indicadores principais" },
      { key: "rh-turnover", caption: "Headcount, admissões e desligamentos" },
    ],
    insights: [
      "O turnover é baixo (1,8% ao ano em média). Analistas e coordenadores saem mais que gerentes.",
      "Mulheres ganham mais que homens em todos os níveis; ajustando por nível, área, tempo de casa e idade, a diferença é de +6,9%, com intervalo que não inclui zero.",
      "Dentro de cada nível, avaliação e salário quase não se relacionam (Spearman entre −0,19 e +0,07): a política não remunera desempenho.",
      "226 dos 432 ativos têm mais de 30 dias de férias acumuladas, um passivo de referência de R$ 4,24 milhões, mais que um mês de folha.",
    ],
    challenges: [
      {
        title: "A data de hoje como armadilha",
        text: "Calcular idade e tempo de casa até hoje, numa base que termina em 2018, somava oito anos a todo mundo. A referência passou a ser o fim da base.",
      },
      {
        title: "Diferença bruta × ajustada",
        text: "A diferença bruta (+19%) mistura nível e área. A ajustada (+6,9%) compara pessoas equivalentes e vem com intervalo de confiança.",
      },
      {
        title: "People Analytics sem expor pessoas",
        text: "A versão anterior tinha um ranking de salários com nomes. Agora nenhum gráfico ou exportação mostra indivíduos.",
      },
    ],
    disclaimer: "Base fictícia de material de curso. Os números demonstram o método.",
  },
  {
    slug: "operacoes-de-credito",
    title: "Operações de Crédito",
    category: "Business Intelligence · Crédito",
    tools: ["Power BI", "DAX"],
    teaser:
      "Volume e quantidade de empréstimos por mês, linha de crédito, filial e cidade, com ticket médio e lojas ativas.",
    cover: "credito",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiM2UyZjBiMjctYmUyMS00YmUyLTg0YWEtMjRlMTJiODU1YTFkIiwidCI6Ijg5NmI3ZjkyLTgyZDItNDc3Ny1hYTQwLThiNjEyZWY2MWJmNCJ9",
    },
    // Sem incorporação: a capa do relatório mostra o logo da empresa (decisão pendente).
    embed: false,
    method: [
      "Indicadores de valor emprestado, ticket médio, quantidade de empréstimos e lojas ativas.",
      "Evolução mensal de valor e quantidade, participação por linha de crédito (consignado, pessoal, cartão, adiantamento de IR) e ranking por filial.",
      "Mapa da quantidade de empréstimos por cidade e filtros por ano, mês e filial.",
    ],
    shots: [{ key: "credito", caption: "Painel de empréstimos" }],
    pending: ["Contexto e problema de negócio", "Origem dos dados", "Principais insights"],
  },
  {
    slug: "analise-obesidade",
    title: "Obesidade em Dados",
    category: "Analytics · Saúde",
    tools: ["Power BI", "Power Query (M)", "DAX", "PBIP / TMDL", "Python", "scikit-learn"],
    teaser:
      "Hábitos alimentares, estilo de vida e perfil de 2.111 respondentes: quais fatores aparecem associados aos níveis mais altos de obesidade.",
    cover: "obesidade-visao-geral",
    links: {
      powerbi:
        "https://app.powerbi.com/view?r=eyJrIjoiNDg4MmY5NzUtNzU3MS00NzQ2LTlhMzQtOGI5ZTU1OWQ0ZGI3IiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9",
      github: "https://github.com/maribarbalho/obesidade-em-dados",
    },
    embed:
      "https://app.powerbi.com/view?r=eyJrIjoiNDg4MmY5NzUtNzU3MS00NzQ2LTlhMzQtOGI5ZTU1OWQ0ZGI3IiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9&pageName=72567a5c68bf28a91621",
    context:
      "Segunda versão do projeto da Fase 4 do Tech Challenge (FIAP), refeita de ponta a ponta. A pergunta central é quais fatores aparecem associados aos níveis mais altos de obesidade e com que grau de confiança dá para afirmar isso. A base pública da UCI (Palechor & De la Hoz Manotas, 2019) tem 2.111 registros e 17 variáveis, com idades de 14 a 61 anos; 77% dos registros são sintéticos (SMOTE) e as classes são balanceadas.",
    questions: [
      "Quem são os respondentes e como se distribuem entre os níveis de obesidade?",
      "Quais hábitos alimentares e de estilo de vida aparecem com mais frequência entre os respondentes em obesidade?",
      "Os hábitos pesam igual para todos, ou dependem do histórico familiar?",
      "O que os dados sustentam, o que não sustentam e o que vale investigar a seguir?",
    ],
    method: [
      "Auditoria da primeira versão, com correção de duas afirmações que os dados não sustentavam.",
      "Preparação no Power Query e uma tabela de respostas em formato longo, com dimensões de fator e nível, para comparar todos os fatores com a mesma lógica.",
      "Métrica central: % em obesidade de cada categoria contra a linha de base, em pontos percentuais, e a amplitude entre categorias (só categorias com 30 ou mais respondentes).",
      "Checagens de qualidade (rótulo × IMC consistente em 95,3% dos casos) e validação cruzada dos números entre a versão 1 e a versão 2.",
      "103 medidas DAX, projeto em PBIP (TMDL/PBIR), sete páginas de tooltip, drill-through de perfil do nível e design system com paleta monocromática.",
    ],
    kpis: {
      items: [
        { value: "2.111", label: "Respondentes" },
        { value: "46,0%", label: "Em obesidade (tipos I a III)" },
        { value: "55,9% × 2,1%", label: "Obesidade com e sem histórico familiar" },
        { value: "68,1%", label: "Histórico + calóricos + sem atividade física (n = 558)" },
      ],
      note: "Base pública com registros majoritariamente sintéticos e classes balanceadas por construção: os percentuais descrevem esta amostra e não representam a prevalência em uma população real.",
    },
    shots: [
      { key: "obesidade-visao-geral", caption: "Visão geral" },
      { key: "obesidade-habitos", caption: "Hábitos alimentares" },
      { key: "obesidade-estilo", caption: "Estilo de vida" },
      { key: "obesidade-combinados", caption: "Fatores combinados" },
      { key: "obesidade-insights", caption: "Insights" },
    ],
    insights: [
      "Histórico familiar é o fator que mais separa os grupos: 55,9% em obesidade com histórico contra 2,1% sem (amplitude de 53,8 p.p.). Ressalva: só 18% dos respondentes não têm histórico.",
      "Consumo frequente de calóricos: 51,1% em obesidade, contra 7,8% sem esse hábito. Com histórico familiar, o hábito leva de 11,6% para 59,9%.",
      "Atividade física tem o gradiente mais coerente: 53,8% (nenhuma), 45,9% (baixa), 41,1% (moderada) e 21,0% (alta).",
      "Vários padrões contrariam o senso comum (lanchar frequentemente 3,3%, 4 ou mais refeições 6,0%, mais de 2 L de água 57,6%, vegetais sempre 54,2%). Hipóteses: causalidade reversa ou efeito da geração sintética.",
      "O gênero muda o tipo de obesidade, não a proporção: 46% em ambos, mas o Tipo II é 99,3% masculino e o Tipo III, 99,7% feminino.",
    ],
    challenges: [
      {
        title: "Associação, não causalidade",
        text: "Dados autodeclarados, transversais e majoritariamente sintéticos, sem variáveis clínicas. A leitura é descritiva: o painel mostra associações, não estima risco individual nem separa causa de consequência.",
      },
      {
        title: "Grupos pequenos",
        text: "Categorias com menos de 30 respondentes ficam ocultas ou em branco, e a base tem 113 respondentes com menos de 18 anos. Isso evita conclusões apoiadas em poucos casos.",
      },
    ],
    model: {
      title: "Modelo preditivo",
      lead:
        "O Random Forest da Fase 4 classificava os sete níveis com 83% de acurácia. A auditoria refez o modelo com validação correta e separou os 515 registros reais dos 1.596 sintéticos: a acurácia vem, sobretudo, da capacidade de reproduzir o gerador.",
      kpis: [
        { value: "83,2%", label: "Acurácia na base inteira (validação cruzada)" },
        { value: "56,9%", label: "Acurácia só nos registros reais" },
        { value: "55,7%", label: "Chute “peso normal” nos registros reais" },
        { value: "0,94", label: "AUC de um detector de registro sintético" },
      ],
      findings: [
        "O SMOTE era aplicado antes da validação cruzada, vazando pontos entre os folds. Agora roda dentro do pipeline, só no treino de cada fold.",
        "Artefatos do gerador: Obesidade III tem 323 mulheres e 1 homem, e todos os seus registros sintéticos “sempre comem vegetais”. Sem gênero e vegetais, a acurácia cai nos sintéticos (91,7% → 87,5%) e quase não muda nos reais (56,9% → 56,3%).",
        "Nos registros reais o modelo erra por no máximo um nível em 81,9% dos casos: capta a direção, não o nível exato.",
        "Recomendação: coletar uma base real e maior antes de qualquer uso clínico e repetir a avaliação.",
      ],
      tools: ["Python", "scikit-learn", "imbalanced-learn", "XGBoost", "Streamlit", "Plotly", "pytest"],
      links: {
        github: "https://github.com/maribarbalho/obesidade-modelo-preditivo",
        demo: "https://obesidade-modelo-preditivo-26ngqvzumexehsfeqsbkjm.streamlit.app/",
      },
    },
    disclaimer:
      "Projeto desenvolvido para fins de estudo e portfólio com base pública (UCI). Os resultados não representam uma população real.",
  },
  {
    slug: "pnad-covid-analytics",
    title: "Quem conseguiu se testar?",
    category: "SQL & Analytics · Saúde pública",
    track: "data",
    format: "Data story interativa",
    tools: ["SQL", "DuckDB", "Python", "Observable Plot", "pytest"],
    teaser:
      "Microdados da PNAD COVID-19 (IBGE) em um pipeline SQL com peso amostral e erro-padrão pelo desenho da amostra: testagem, grupo de risco e dependência do SUS.",
    cover: "pnad-mapa",
    links: {
      demo: "https://maribarbalho.github.io/pnad-covid-analytics/",
      github: "https://github.com/maribarbalho/pnad-covid-analytics",
    },
    embed: false,
    context:
      "Versão revisada do Tech Challenge da Fase 3 (FIAP). Um hospital quer se preparar para um novo surto e precisa saber quem adoece, quem procura atendimento, quem depende do SUS e quem ficou sem diagnóstico. A primeira versão contava entrevistas em SQL Server; esta refaz o pipeline em camadas SQL, aplica o peso amostral da pesquisa e valida os resultados contra os números publicados pelo IBGE.",
    questions: [
      "Quantas pessoas se testaram e quantas testaram positivo, mês a mês?",
      "A testagem chegou igualmente a todos os perfis de escolaridade, renda, idade e território?",
      "Quantas pessoas em grupo de risco dependem exclusivamente do SUS, e onde estão?",
      "Como o comportamento de isolamento mudou entre julho e novembro de 2020?",
    ],
    method: [
      "Ingestão automática de cinco meses de microdados do FTP do IBGE (jul. a nov./2020), com SHA-256 registrado.",
      "Camadas SQL em DuckDB: staging (1,9 milhão de entrevistas tipadas), intermediate (indicadores 0/1 nulos fora do seu universo) e marts.",
      "Estimativas ponderadas pelo peso amostral e erro-padrão por linearização de Taylor (estrato e UPA), calculados em SQL e testados contra uma implementação independente em NumPy.",
      "Data story estática com Observable Plot no GitHub Pages: séries com intervalo de confiança, perfis, mapa em grade por UF e recomendações.",
    ],
    kpis: {
      items: [
        { value: "28,6 mi", label: "Já tinham feito teste até nov./2020 (13,5%)" },
        { value: "28,2% × 10,0%", label: "Testados: superior completo × até fundamental incompleto" },
        { value: "39,2 mi", label: "Em grupo de risco sem plano de saúde" },
        { value: "23% → 11%", label: "Ficaram rigorosamente em casa, jul. → nov." },
      ],
      note: "Estimativas para a população brasileira, com intervalo de 95% de confiança na página. O total de testados (28,6 mi) e a positividade (22,7%) batem com os números divulgados pelo IBGE.",
    },
    shots: [
      { key: "pnad-mapa", caption: "Mapa em grade por UF" },
      { key: "pnad-acesso", caption: "Quem conseguiu se testar" },
      { key: "pnad-testagem", caption: "Testagem e positividade" },
    ],
    insights: [
      "A testagem mais que dobrou entre julho (6,3%) e novembro (13,5%), com a positividade estável entre 20,4% e 22,7% de quem fez teste.",
      "O teste chegou primeiro a quem tinha escolaridade e plano: 28,2% dos adultos com superior completo contra 10,0% de quem não completou o fundamental; 22,2% com plano contra 10,2% sem.",
      "O grupo de maior risco se testou menos: 10,9% das pessoas com 70 anos ou mais contra 19,5% das de 30 a 39 anos.",
      "Entre 72% e 77% dos atendimentos por sintomas foram no SUS. No Maranhão, 91% do grupo de risco não tem plano; em números absolutos, São Paulo concentra 8,0 milhões de pessoas nessa situação.",
    ],
    challenges: [
      {
        title: "Contar entrevistas não é estimar",
        text: "A amostra tem 29% das entrevistas no Sudeste, que concentra 42% da população. Sem peso, o grupo de risco sairia com 30,1% da população em vez de 26,9%, cerca de 6,7 milhões de pessoas a mais.",
      },
      {
        title: "Dupla contagem no painel",
        text: "A pesquisa reentrevista os mesmos domicílios todo mês. Somar meses empilhados, como na primeira versão, contava a mesma pessoa até quatro vezes. Agora cada estimativa é mensal.",
      },
      {
        title: "Universo de cada pergunta",
        text: "Perguntas como trabalho remoto só são feitas a parte dos ocupados. Definir o denominador errado levava a 75% em home office; com o universo correto, 8,9% de quem trabalhou (7,3 milhões de pessoas em novembro).",
      },
    ],
    disclaimer: "Dados públicos do IBGE (PNAD COVID-19). Associações descritas não são relações de causa.",
  },
  {
    slug: "acidentes-rodovias-federais",
    title: "Onde se morre nas rodovias federais",
    category: "Engenharia de Dados · Mobilidade",
    track: "data",
    format: "Mapa interativo",
    tools: ["Polars", "PySpark", "Databricks", "Delta Lake", "Python", "Observable Plot"],
    teaser:
      "632,7 mil acidentes da PRF (2017–2025) em um pipeline medalhão que roda em Polars e no Databricks com os mesmos números: trechos críticos, causas mais letais e quem morre.",
    cover: "rodovias-mapa",
    links: {
      demo: "https://maribarbalho.github.io/acidentes-rodovias-federais/",
      github: "https://github.com/maribarbalho/acidentes-rodovias-federais",
    },
    embed: false,
    context:
      "Evolução de um exercício de Polars do curso de Big Data (Senai). Os boletins de acidentes da Polícia Rodoviária Federal são públicos, mas chegam em CSVs anuais com encoding antigo, decimal com vírgula e um arquivo de pessoas que repete cada vítima para cada causa. O objetivo foi montar um pipeline confiável e apontar onde, quando e por que os acidentes matam, para priorizar intervenções.",
    questions: [
      "A letalidade dos acidentes nas rodovias federais está caindo ou subindo?",
      "Quais trechos de 10 km concentram mais mortes?",
      "Quais causas são frequentes e quais são letais?",
      "Em que condições (horário, tipo de pista, área) o risco de morte é maior, e quem são as vítimas?",
    ],
    method: [
      "Ingestão automática de 18 arquivos da PRF (ocorrências e pessoas, 2017 a 2025), com SHA-256 registrado.",
      "Pipeline medalhão: bronze (CSV como publicado), silver (tipos, padronização, flags de qualidade, uma linha por pessoa) e gold (agregados para a página).",
      "Mesmo desenho em Polars, localmente, e em PySpark no Databricks (serverless, Unity Catalog, tabelas Delta); os cinco totais de controle são idênticos nas duas engines.",
      "Página estática com Observable Plot: mapa da malha federal desenhado pelos acidentes, trechos críticos, frequência × letalidade por causa, hora × dia e perfil das vítimas.",
    ],
    kpis: {
      items: [
        { value: "50,8 mil", label: "Mortos de 2017 a 2025" },
        { value: "7,0 → 8,3", label: "Mortos a cada 100 acidentes, 2017 → 2025" },
        { value: "11,9 × 5,2", label: "Letalidade em pista simples × dupla" },
        { value: "32%", label: "Dos óbitos de 2021–2025 eram de motociclistas" },
      ],
      note: "Óbitos registrados nos boletins da PRF, apenas em rodovias federais. Análises por causa e condição usam 2021 a 2025, período em que a lista de causas da PRF é estável.",
    },
    shots: [
      { key: "rodovias-mapa", caption: "Mapa e trechos críticos" },
      { key: "rodovias-causas", caption: "Frequência × letalidade por causa" },
      { key: "rodovias-contexto", caption: "Condições e hora × dia" },
      { key: "rodovias-metodo", caption: "Pipeline e reconciliação Polars × Databricks" },
    ],
    insights: [
      "Os acidentes registrados caíram de 89,6 mil (2017) para 72,5 mil (2025), mas as mortes quase não caíram (6.248 para 6.043): a letalidade subiu de 7,0 para 8,3 mortos a cada 100 acidentes.",
      "Transitar na contramão é a causa que mais mata (4.163 mortos, 37,4 a cada 100 acidentes), com um quarto do volume das causas mais frequentes.",
      "Pista simples (11,9) e área rural (11,0) têm mais que o dobro da letalidade de pista dupla (5,2) e área urbana (4,9); a noite (11,5) tem quase o dobro da do dia (6,1).",
      "O pico de mortes é domingo às 19h. Motociclistas são 32% dos óbitos, homens 82% e pedestres 15%.",
    ],
    challenges: [
      {
        title: "Ids em notação científica",
        text: "Cinco ids redondos vinham como \"1e+05\" no CSV. Convertidos direto para inteiro, viravam nulos e quatro acidentes sumiam no dedupe. A camada silver converte via float.",
      },
      {
        title: "Uma vítima, várias linhas",
        text: "O arquivo de pessoas repete cada vítima para cada causa e tipo do acidente: 4,07 milhões de linhas para 1,51 milhão de pessoas. Contar linhas inflaria os óbitos; a silver mantém só a causa principal, e os óbitos batem com o arquivo de ocorrências.",
      },
      {
        title: "Duas engines, um resultado",
        text: "O notebook PySpark termina com uma célula que compara os totais com a versão em Polars e falha se houver qualquer diferença. No Databricks, os cinco totais conferiram.",
      },
    ],
    disclaimer: "Dados públicos da PRF. Associações descritas não são relações de causa.",
  },
  {
    slug: "match-candidatos-vagas",
    title: "Match candidato × vaga",
    category: "Machine Learning · NLP · RH",
    track: "ml",
    format: "App no Hugging Face",
    tools: ["Python", "scikit-learn", "sentence-transformers", "TF-IDF", "Gradio", "Hugging Face"],
    teaser:
      "Datathon da Decision: a similaridade entre currículo e vaga encontra os candidatos que os hunters escolhem (AUC 0,88), mas quase não indica quem será contratado (AUC 0,54).",
    cover: "match-hero",
    links: {
      demo: "https://huggingface.co/spaces/marianabarbalho/match-candidatos-vagas",
      github: "https://github.com/maribarbalho/match-candidatos-vagas",
    },
    embed: false,
    context:
      "Evolução do Datathon da pós em Data Analytics (FIAP). A Decision, bodyshop de TI, queria IA para acelerar o match entre candidatos e vagas. Em vez de assumir que a similaridade de texto resolve, testei onde ela ajuda, usando o histórico real de 53,8 mil prospecções: na busca de candidatos na base ou na escolha de quem será contratado.",
    questions: [
      "A similaridade entre vaga e currículo encontra, na base, os candidatos que os hunters escolheram?",
      "Entre os escolhidos, ela indica quem foi contratado?",
      "TF-IDF, embeddings em inglês, embeddings multilíngues ou um modelo supervisionado: qual funciona melhor?",
      "Onde o funil de recrutamento perde mais candidatos?",
    ],
    method: [
      "ETL dos três JSONs aninhados da Decision em tabelas, sem nomes, contatos, comentários de recrutadores ou remuneração.",
      "Etapa de busca: prospectados contra uma amostra de 4 mil candidatos da base (AUC e recall no top 1%). Etapa de decisão: contratados contra não contratados dentro da mesma vaga (AUC, hit@3, MRR).",
      "TF-IDF, all-MiniLM-L6-v2 (o modelo salvo no projeto original do grupo, só em inglês), paraphrase-multilingual-MiniLM-L12-v2 e HistGradientBoosting com GroupKFold por vaga; aleatório calculado analiticamente e intervalos por bootstrap.",
      "App em Gradio no Hugging Face com os resultados e um teste de aderência; o modelo publicado usa vocabulário só das vagas, sem nomes de pessoas.",
    ],
    kpis: {
      items: [
        { value: "0,88", label: "AUC na busca: prospectado × candidato da base" },
        { value: "28% × 1%", label: "Prospectados no top 1% da lista: TF-IDF × acaso" },
        { value: "0,54", label: "AUC na decisão: contratado × não contratado (IC 0,51–0,57)" },
        { value: "16,8", label: "Prospecções por contratação" },
      ],
      note: "Avaliação em 577 vagas com ao menos 5 prospects com currículo e um contratado (6.439 pares). Base anonimizada pela Decision; nenhum dado de candidato é publicado.",
    },
    shots: [
      { key: "match-hero", caption: "Resultados principais" },
      { key: "match-busca", caption: "Etapa de busca" },
    ],
    insights: [
      "Na busca, o TF-IDF coloca 28% dos candidatos escolhidos pelos hunters no top 1% de uma lista com 4 mil candidatos da base: 28 vezes o acaso.",
      "Na decisão, nenhum modelo separa bem o contratado dos demais prospectados. O melhor tem AUC de 0,54; embeddings e supervisionados ficam dentro da margem do acaso.",
      "Termos técnicos exatos (SAP, ABAP, Java, AWS) pesam mais que o sentido geral do texto: o TF-IDF supera os embeddings nas vagas de TI.",
      "Só 23% das vagas têm contratação registrada; vagas SAP convertem 2,7% das prospecções, contra 6,1% nas demais.",
    ],
    challenges: [
      {
        title: "Medir antes de recomendar",
        text: "O app original do grupo recomendava vagas por similaridade sem avaliar se isso acertava. A avaliação mostrou onde a abordagem funciona (busca) e onde não funciona (decisão).",
      },
      {
        title: "O modelo errado na pasta",
        text: "O projeto do grupo guardava um modelo de embeddings só em inglês para textos em português. Comparei os dois na mesma avaliação; nenhum superou o TF-IDF.",
      },
      {
        title: "Publicar sem expor pessoas",
        text: "Mesmo anonimizada, a base tem nomes fictícios. O vocabulário publicado foi aprendido só com as vagas, e todo termo com nome de pessoa foi removido, mantendo o desempenho (AUC 0,880 × 0,884).",
      },
    ],
    disclaimer: "Base do Datathon FIAP, anonimizada pela Decision. Aderência de texto é apoio à triagem, não decisão de contratação.",
  },
  {
    slug: "dashboard-vendas-streamlit",
    title: "Vendas via API",
    category: "Analytics · Python",
    tools: ["Python", "Pandas", "Streamlit", "Plotly", "Requests"],
    teaser:
      "Dashboard alimentado por uma API: receita e quantidade por estado, mês, categoria e vendedor, com filtros e exportação.",
    cover: null,
    links: { github: "https://github.com/maribarbalho/dashboard_vendas" },
    context:
      "Aplicação que consome dados de vendas de uma API pública fictícia e oferece duas visões: um dashboard de desempenho e uma área de dados brutos para explorar e exportar.",
    method: [
      "Consumo da API com Requests e tratamento em Pandas.",
      "Filtros por região, ano e vendedores; receita e quantidade por estado, mês, categoria e vendedor.",
      "Área de dados brutos com filtros avançados, seleção de colunas e exportação em CSV.",
    ],
    pending: ["Capturas de tela da aplicação", "Principais insights"],
  },
];

export const projects: Project[] = ORDER.map((slug) => {
  const p = all.find((x) => x.slug === slug);
  if (!p) throw new Error(`Projeto "${slug}" listado em ORDER não existe.`);
  return p;
});

/** Cases de BI (carrossel de destaques) e demais cases (seção "Além do BI"). */
export const biProjects = projects.filter((p) => (p.track ?? "bi") === "bi");
export const moreProjects = projects.filter((p) => (p.track ?? "bi") !== "bi");

export const projectSlugs = projects.map((p) => p.slug);

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
