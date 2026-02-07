const PHONE = "5511970359181";

const PLAYLISTS = {
  feliz: "https://open.spotify.com/playlist/2WCT1kn624vQSn8krxMsOl?si=8147e05d00054c90",
  triste: "https://open.spotify.com/playlist/0uWiMBfFh60jbT9iA4MXpX?si=08681d725c5b4cb5",
  naosei: "https://open.spotify.com/playlist/5uLXqxuzcGU5IlUPga6Eq3?si=022443bd47ac4955"
};

const panel = document.getElementById("panel");

function waLink(text) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}

function setPanel(view) {
  const content = {
    feliz: {
      title: "Dias felizes",
      text: "Que bom que está se sentindo bem. Se quiser algo para ouvir, pode ouvir a playlist que fiz para você :)",
      playlist: PLAYLISTS.feliz,
      waText: "Ooooi :)"
    },
    triste: {
      title: "Dias tristes",
      text: "Estou do seu lado momo, pode me chamar se precisar :)",
      playlist: PLAYLISTS.triste,
      waText: "Ooooi :("
    },
    naosei: {
      title: "Sentimentos mistos",
      text: "Escuta a playlist que fiz para você, talvez te ajude. Me chama, me liga, mas não fica sozinho",
      playlist: PLAYLISTS.naosei,
      waText: "Ooooi :|"
    }
  }[view];

  if (!content) return;

  panel.innerHTML = `
    <div class="panel-inner">
      <h3>${content.title}</h3>
      <p>${content.text}</p>

      <div class="cta-row">
        <a class="cta" href="${content.playlist}" target="_blank" rel="noopener">
          Ouvir playlist
          <small>(Spotify)</small>
        </a>

        <a class="cta" href="${waLink(content.waText)}" target="_blank" rel="noopener">
          Conversar
          <small>(WhatsApp)</small>
        </a>
      </div>
    </div>
  `;
}

document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', (e) => {
    const action = e.target.getAttribute('data-action');
    showContent(action);
  });
});

function showContent(action) {
  switch (action) {
    case 'conversar':
      panel.innerHTML = `
        <div class="panel-inner">
          <h3>Conversar</h3>
          <p class="conversation-text">Se você estiver precisando de alguém para conversar, me chamaa. <br> 
    <a class="conversation-button" href="${waLink('Olaaa')}" target="_blank" rel="noopener">Clique aqui para iniciar a conversa</a>
</p>

        </div>
      `;
      break;

    case 'galeria':
      panel.innerHTML = `
        <div class="panel-inner">
          <h3>Galeria de fotos</h3>
          <div class="gallery-grid" id="galleryGrid">
            ${[1,2,3,4,5,6].map(n => `
              <img src="photo${n}.jpg" alt="Foto ${n}" class="gallery-item" loading="lazy" onerror="this.style.display='none'">
            `).join("")}
          </div>
        </div>
      `;
      break;

    
  }
}
