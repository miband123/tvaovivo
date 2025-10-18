import { NewsArticle, Category, WeatherData, HoroscopeSign, LotteryResult } from '../types/news';

export const categories: Category[] = [
  { id: '1', name: 'Brasil', slug: 'brasil', description: 'Notícias nacionais', color: '#059669' },
  { id: '2', name: 'Política', slug: 'politica', description: 'Política nacional e local', color: '#DC2626' },
  { id: '3', name: 'Esporte', slug: 'esporte', description: 'Cobertura esportiva', color: '#10B981' },
  { id: '4', name: 'Cidade', slug: 'cidade', description: 'Notícias locais', color: '#7C3AED' },
  { id: '5', name: 'Notícias', slug: 'noticias', description: 'Notícias gerais', color: '#6B7280' },
  { id: '6', name: 'Vídeos', slug: 'videos', description: 'Conteúdo audiovisual', color: '#EA580C' },
  { id: '7', name: 'Policial', slug: 'policial', description: 'Notícias policiais', color: '#DC2626' },
  { id: '8', name: 'Agro Negócio', slug: 'agro-negocio', description: 'Agronegócio e agricultura', color: '#16A34A' },
  { id: '9', name: 'Chapadão do Sul', slug: 'chapadao-do-sul', description: 'Notícias de Chapadão do Sul', color: '#0EA5E9' },
];

export const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Governo Anuncia Novo Programa de Investimentos em Infraestrutura',
    summary: 'Iniciativa prevê investimento de R$ 350 bilhões em rodovias, ferrovias e portos até 2027.',
    content: 'O governo federal anunciou hoje um novo programa de investimentos em infraestrutura que promete revolucionar o setor de transportes no país. O plano, batizado de "Brasil em Movimento", prevê um aporte de R$ 350 bilhões em obras de rodovias, ferrovias e portos ao longo dos próximos quatro anos.',
    category: 'política',
    city: 'Brasília',
    author: 'Ana Silva',
    publishedDate: new Date('2025-01-10T10:30:00'),
    image: 'https://images.pexels.com/photos/290275/pexels-photo-290275.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['infraestrutura', 'governo', 'investimento'],
    isBreaking: true,
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'São Paulo Inaugura Novo Complexo Cultural no Centro',
    summary: 'Espaço multifuncional abrigará teatro, cinema e biblioteca com mais de 100 mil livros.',
    content: 'A cidade de São Paulo ganhou um novo complexo cultural no centro histórico. O espaço, construído em um antigo edifício restaurado, conta com teatro para 500 pessoas, cinema com três salas e uma biblioteca moderna.',
    category: 'cidade',
    city: 'São Paulo',
    author: 'Carlos Pereira',
    publishedDate: new Date('2025-01-10T08:15:00'),
    image: 'https://images.pexels.com/photos/1172849/pexels-photo-1172849.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['cultura', 'são paulo', 'infraestrutura'],
    readTime: '3 min'
  },
  {
    id: '3',
    title: 'Tribunal de Contas da União Abre Concurso com 20 Vagas',
    summary: 'Inscrições começam na próxima segunda-feira para cargos de auditor e técnico.',
    content: 'O Tribunal de Contas da União (TCU) publicou edital para novo concurso público com 20 vagas imediatas e formação de cadastro de reserva. As oportunidades são para os cargos de Auditor Federal de Controle Externo e Técnico Federal de Controle Externo.',
    category: 'noticias',
    city: 'Brasília',
    author: 'Marina Santos',
    publishedDate: new Date('2025-01-10T07:45:00'),
    image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['tcu', 'concurso público', 'federal'],
    readTime: '4 min'
  },
  {
    id: '4',
    title: 'Festival de Cinema Brasileiro Bate Recorde de Público',
    summary: 'Evento em Gramado recebeu mais de 100 mil visitantes em seis dias de programação.',
    content: 'O Festival de Cinema Brasileiro de Gramado encerrou sua 53ª edição com números recordes. Mais de 100 mil pessoas passaram pelos cinemas e eventos culturais da cidade durante os seis dias de festival.',
    category: 'videos',
    city: 'Gramado',
    author: 'Roberto Lima',
    publishedDate: new Date('2025-01-09T19:20:00'),
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['cinema', 'festival', 'gramado'],
    readTime: '3 min'
  },
  {
    id: '5',
    title: 'Dólar Fecha em Alta Após Decisão do Banco Central',
    summary: 'Moeda americana encerrou o dia cotada a R$ 5,85, maior valor em duas semanas.',
    content: 'O dólar teve forte alta nesta quinta-feira e fechou cotado a R$ 5,85, representando uma valorização de 2,1% no dia. A alta da moeda americana veio após decisão do Banco Central de manter a taxa Selic em 12,25% ao ano.',
    category: 'brasil',
    city: 'São Paulo',
    author: 'Fernanda Costa',
    publishedDate: new Date('2025-01-09T18:00:00'),
    image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['dólar', 'banco central', 'selic'],
    readTime: '2 min'
  },
  {
    id: '6',
    title: 'Operação Policial Prende Quadrilha de Tráfico de Drogas',
    summary: 'Ação coordenada entre Polícia Civil e Militar resultou na prisão de 12 suspeitos.',
    content: 'Uma operação conjunta entre a Polícia Civil e Militar desarticulou uma quadrilha especializada no tráfico de drogas que atuava na região metropolitana. Foram apreendidos 50 kg de cocaína e R$ 200 mil em espécie.',
    category: 'policial',
    city: 'Campo Grande',
    author: 'João Santos',
    publishedDate: new Date('2025-01-09T16:30:00'),
    image: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['polícia', 'tráfico', 'operação'],
    readTime: '4 min'
  },
  {
    id: '7',
    title: 'Flamengo Vence Clássico e Assume Liderança do Campeonato',
    summary: 'Rubro-negro derrotou o Vasco por 3x1 no Maracanã e chegou aos 45 pontos.',
    content: 'O Flamengo venceu o clássico contra o Vasco por 3x1 no Maracanã e assumiu a liderança isolada do Campeonato Brasileiro. Os gols foram marcados por Pedro, Gabigol e Arrascaeta.',
    category: 'esporte',
    city: 'Rio de Janeiro',
    author: 'Carlos Esporte',
    publishedDate: new Date('2025-01-09T22:15:00'),
    image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['futebol', 'flamengo', 'campeonato'],
    readTime: '3 min'
  },
  {
    id: '8',
    title: 'Safra de Soja Bate Recorde em Mato Grosso do Sul',
    summary: 'Estado registra produção de 12,5 milhões de toneladas, superando expectativas.',
    content: 'Mato Grosso do Sul registrou uma safra recorde de soja em 2024/25, com produção de 12,5 milhões de toneladas. O resultado superou as expectativas iniciais em 8% e consolida o estado como segundo maior produtor do país.',
    category: 'agro negócio',
    city: 'Campo Grande',
    author: 'Maria Agro',
    publishedDate: new Date('2025-01-09T14:20:00'),
    image: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['soja', 'agronegócio', 'mato grosso do sul'],
    readTime: '5 min'
  },
  {
    id: '9',
    title: 'Chapadão do Sul Inaugura Nova Unidade de Saúde',
    summary: 'Centro médico atenderá 15 mil habitantes com equipamentos de última geração.',
    content: 'A cidade de Chapadão do Sul inaugurou uma nova unidade de saúde que promete revolucionar o atendimento médico na região. O centro conta com equipamentos modernos e capacidade para atender 15 mil habitantes.',
    category: 'chapadão do sul',
    city: 'Chapadão do Sul',
    author: 'Pedro Local',
    publishedDate: new Date('2025-01-09T11:00:00'),
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['saúde', 'chapadão do sul', 'inauguração'],
    readTime: '3 min'
  },
  {
    id: '10',
    title: 'Assalto a Banco Mobiliza Forças Policiais na Capital',
    summary: 'Criminosos fugiram com quantia não divulgada após confronto com seguranças.',
    content: 'Um assalto a banco na região central de Campo Grande mobilizou diversas viaturas da Polícia Militar na manhã desta quinta-feira. Os criminosos conseguiram fugir após confronto com seguranças, mas deixaram rastros que estão sendo investigados.',
    category: 'policial',
    city: 'Campo Grande',
    author: 'Ana Polícia',
    publishedDate: new Date('2025-01-09T09:45:00'),
    image: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['assalto', 'banco', 'polícia'],
    readTime: '4 min'
  },
  {
    id: '11',
    title: 'Corinthians Contrata Novo Técnico para Temporada 2025',
    summary: 'Clube paulista anuncia chegada de treinador português com vasta experiência.',
    content: 'O Sport Club Corinthians Paulista anunciou oficialmente a contratação de um novo técnico para a temporada 2025. O treinador português chega com vasta experiência no futebol europeu e promete implementar um novo estilo de jogo.',
    category: 'esporte',
    city: 'São Paulo',
    author: 'Roberto Futebol',
    publishedDate: new Date('2025-01-09T15:30:00'),
    image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['corinthians', 'técnico', 'contratação'],
    readTime: '3 min'
  }
];

export const weatherData: WeatherData = {
  city: 'São Paulo',
  temperature: 24,
  condition: 'Parcialmente nublado',
  humidity: 65,
  windSpeed: 15,
  forecast: [
    { day: 'Hoje', high: 26, low: 18, condition: 'Sol' },
    { day: 'Amanhã', high: 28, low: 20, condition: 'Parcial' },
    { day: 'Sábado', high: 25, low: 17, condition: 'Chuva' },
    { day: 'Domingo', high: 23, low: 16, condition: 'Nublado' },
  ]
};

export const horoscope: HoroscopeSign[] = [
  { sign: 'Áries', prediction: 'Dia favorável para novos projetos. Sua energia estará em alta.', luckyNumber: 7, luckyColor: 'Vermelho' },
  { sign: 'Touro', prediction: 'Momento de cautela nas finanças. Evite gastos desnecessários.', luckyNumber: 15, luckyColor: 'Verde' },
  { sign: 'Gêmeos', prediction: 'Comunicação será sua ferramenta principal hoje. Use-a bem.', luckyNumber: 23, luckyColor: 'Amarelo' },
];

export const lotteryResults: LotteryResult[] = [
  { name: 'Mega-Sena', numbers: [7, 23, 44, 45, 51, 56], prize: 'R$ 52.000.000', drawDate: new Date('2025-01-09') },
  { name: 'Lotofácil', numbers: [2, 5, 8, 12, 15, 18, 20, 21, 23, 24, 25, 26, 29, 30, 32], prize: 'R$ 4.000.000', drawDate: new Date('2025-01-09') },
  { name: 'Quina', numbers: [15, 23, 44, 68, 72], prize: 'R$ 8.500.000', drawDate: new Date('2025-01-09') },
];