function carregarFilme(indice) {
    fetch('filmes.json')
      .then(response => response.json())
      .then(data => {
        const filme = data.filmes[indice];
  
        document.getElementById('resultado').innerHTML = `
          <strong>Título:</strong> ${filme.titulo}<br>
          <strong>Diretor:</strong> ${filme.diretor}<br>
          <strong>Ano:</strong> ${filme.ano}<br>
          <strong>Gênero:</strong> ${filme.genero}<br>
          <strong>Nota:</strong> ${filme.nota}
        `;
      })
      .catch(error => {
        console.error("Erro ao carregar os dados:", error);
      });
  }
  