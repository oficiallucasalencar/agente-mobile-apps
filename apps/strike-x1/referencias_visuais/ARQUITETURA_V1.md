# Arquitetura V1 - Strike X1
- Motor 3D alvo: WebGL/Three.js (evitar tela azul vazia ou HUD puramente textual).
- Modulos obrigatorios:
  - src/data/arsenal.js: categorias (Rifle, Espingarda, SMG, Sniper, Especial, Prototipo) e slots (capacete, colete, botas, luvas) liberados no nivel maximo sem grind.
  - src/engine/balistica.js: dano, cadencia, recuo, dispersao, alcance e recarga por arma.
  - src/engine/arena3d.js: camera FPS, arma visivel com recuo/troca, mapa com coberturas e colisoes.
  - src/audio/somTatico.js: tiros por classe, recarga, passos, impacto e chamadas de radio offline (base para voz online do batalhao na V2).
  - src/screens/ArsenalScreen.js e src/screens/PartidaScreen.js: lobby e HUD sincronizados.
- Regra de edicao: evitar jogar tudo num App.js monolitico; manter imports validos antes de publicar.
- Escopo V2 (fora do ciclo atual): radio de voz em tempo real entre jogadores (RTC, PTT, servidor e permissao de microfone).
