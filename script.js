const cepInput = document.getElementById("cep");

cepInput.addEventListener("blur", buscarCEP);

async function buscarCEP() {

  let cep = cepInput.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    alert("CEP inválido");
    return;
  }

  try {

    const resposta =
      await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    const dados = await resposta.json();

    if (dados.erro) {
      alert("CEP não encontrado");
      return;
    }

    document.getElementById("logradouro")
      .value = dados.logradouro;

    document.getElementById("bairro")
      .value = dados.bairro;

    document.getElementById("cidade")
      .value = dados.localidade;

    document.getElementById("uf")
      .value = dados.uf;

  } catch {

    alert("Erro ao buscar CEP");

  }
}