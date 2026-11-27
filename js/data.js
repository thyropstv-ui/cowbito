/* ==========================================================================
   COWBAS® HUB — DADOS DO SITE
   Edite SOMENTE este arquivo para adicionar, alterar ou remover conteúdo.
   (Comandos, RetroAchievements, Hall dos Conquistadores e links.)

   ⚠ Os comandos abaixo são EXEMPLOS. Troque pelos comandos reais da sua live.
   ========================================================================== */

window.SITE_DATA = {

  /* ---------- Perfil geral / cabeçalho ---------- */
  profile: {
    name: "Cowbas®",
    handle: "@cowbas",
    subtitle: "RetroGaming, tutoriais e caça às conquistas. Central oficial com comandos da live, RetroAchievements e Hall dos Conquistadores.",
    isLive: false, // true mostra o selo "AO VIVO" no topo
    stats: [
      { value: "8,85 mil", label: "inscritos no YouTube" },
      { value: "2 mil",    label: "vídeos publicados" },
      { value: "Semanal",  label: "vídeos novos toda semana" },
      { value: "RetroAch.", label: "caçador de conquistas" }
    ]
  },

  /* ---------- Comandos da live e comando de voz ----------
     id:        identificador único (texto sem espaços)
     command:   o que o espectador digita/fala (é o que o botão "Copiar" copia)
     desc:      explicação curta do efeito
     category:  "voz" | "audio" | "chat" | "info"   (veja categories abaixo)
  ---------------------------------------------------------------------- */
  categories: [
    { id: "todos", label: "Todos" },
    { id: "voz",   label: "Comando de Voz" },
    { id: "audio", label: "Áudio / TTS" },
    { id: "chat",  label: "Interação / Chat" },
    { id: "info",  label: "Info / Canal" }
  ],

  commands: [
    { id: "voz-exemplo",  command: "!voz texto",     desc: "Exemplo: faz o texto ser falado em voz na live (substitua pelo comando real).", category: "voz" },
    { id: "audio-exemplo", command: "!tts mensagem", desc: "Exemplo: envia uma mensagem em áudio/TTS para a transmissão.",                 category: "audio" },
    { id: "chat-exemplo", command: "!sorteio",       desc: "Exemplo: entra no sorteio da live.",                                          category: "chat" },
    { id: "chat-jogo",    command: "!jogo",          desc: "Exemplo: mostra qual jogo está rolando agora.",                               category: "chat" },
    { id: "info-ra",      command: "!ra",            desc: "Exemplo: mostra o link do perfil no RetroAchievements.",                      category: "info" },
    { id: "info-hall",    command: "!hall",          desc: "Exemplo: mostra o link do Hall dos Conquistadores.",                          category: "info" },
    { id: "info-canal",   command: "!canal",         desc: "Exemplo: link do canal e das redes sociais.",                                 category: "info" }
  ],

  /* Link de referência/fallback para o Comando de Voz (biolink antigo) */
  voiceFallback: {
    label: "Acessar o Comando de Voz no biolink",
    url: "https://biolink.website/comandodevoz",
    note: "Se algo não aparecer aqui, a página original continua disponível:"
  },

  /* ---------- RetroAchievements ----------
     Como atualizar:
       1) MANUAL: edite os números abaixo e a data em "updated".
       2) AUTOMÁTICO (opcional): veja o README (seção "Automatizar o RetroAchievements").
          Um GitHub Action pode gerar um JSON com a API oficial e você ajusta o app.js
          para ler esse arquivo em vez deste objeto.
  ---------------------------------------------------------------------- */
  retroachievements: {
    user: "Cowbas",
    url: "https://retroachievements.org/user/Cowbas",
    avatar: "",            // URL de uma imagem de avatar (opcional)
    updated: "2026-11-27", // data da última atualização manual
    summary: {
      points: "—",         // pontos totais (ex.: "12.345")
      softcore: "—",       // pontos softcore (opcional)
      mastered: "—",       // jogos masterizados/completos
      beaten: "—"          // jogos zerados (beaten)
    },
    // Jogos em destaque. cover: URL da capa (opcional). progress: 0-100.
    featured: [
      {
        title: "Hellfire",
        console: "Mega Drive",
        cover: "",
        achievements: 23,
        unlocked: 22,
        points: 238,
        retroPoints: "12.53",
        status: "Zerado (beaten)",
        rarity: "4 conquistas raras",
        url: "https://retroachievements.org/user/Cowbas"
      }
      // Copie o bloco acima para adicionar mais jogos.
    ]
  },

  /* ---------- Hall dos Conquistadores ---------- */
  hall: {
    name: "Hall dos Conquistadores",
    url: "https://halldosconquistadores.wpcomstaging.com/cowbas/",
    description: "Perfil de Cowbas no Hall dos Conquistadores, a comunidade que reconhece quem zera e completa jogos com conquistas.",
    milestones: [
      { icon: "🏆", title: "Participação no Hall", text: "Membro do Hall dos Conquistadores (edite este texto)." },
      { icon: "🎮", title: "Marco de zeramento",   text: "Ex.: Hellfire (Mega Drive) zerado ao vivo." },
      { icon: "⭐", title: "Mastery em destaque",  text: "Adicione aqui seus masteries mais marcantes." }
    ]
  },

  /* ---------- Canal do YouTube e links úteis ---------- */
  links: [
    { icon: "▶", title: "Canal do YouTube", desc: "Cowbas® (@cowbas), vídeos novos toda semana.", url: "https://www.youtube.com/@cowbas" },
    { icon: "🏆", title: "RetroAchievements", desc: "Perfil Cowbas.", url: "https://retroachievements.org/user/Cowbas" },
    { icon: "🥇", title: "Hall dos Conquistadores", desc: "Perfil completo.", url: "https://halldosconquistadores.wpcomstaging.com/cowbas/" },
    { icon: "🎙", title: "Comando de Voz", desc: "Página original do biolink.", url: "https://biolink.website/comandodevoz" },
    { icon: "📘", title: "Facebook", desc: "Página no Facebook (ajuste o link).", url: "https://www.facebook.com/cowbas" }
    // Adicione Instagram, Telegram, Discord etc. no mesmo formato.
  ],

  playlists: [
    { icon: "🎮", title: "Gameplays RetroGames", desc: "Troque pelo link da sua playlist.", url: "https://www.youtube.com/@cowbas/playlists" },
    { icon: "🛠", title: "Tutoriais", desc: "Troque pelo link da sua playlist.", url: "https://www.youtube.com/@cowbas/playlists" },
    { icon: "🔴", title: "Lives", desc: "Transmissões ao vivo e gravadas.", url: "https://www.youtube.com/@cowbas/streams" }
  ]
};
