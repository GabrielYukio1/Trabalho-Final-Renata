
function enviarFormulario() {
  var nome = document.getElementById("nome").value;
  var email = document.getElementById("email").value;
  var assunto = document.getElementById("assunto").value;
  var mensagem = document.getElementById("mensagem").value;
  var aviso = document.getElementById("aviso");

  s
  if (nome === "" || email === "" || assunto === "" || mensagem === "") {
    aviso.textContent = "❌ Por favor, preencha todos os campos!";
    aviso.style.color = "red";
    return;
  }

  
  aviso.textContent = "✅ Mensagem enviada com sucesso! Obrigado, " + nome + "!";
  aviso.style.color = "green";

  
  document.getElementById("nome").value = "";
  document.getElementById("email").value = "";
  document.getElementById("assunto").value = "";
  document.getElementById("mensagem").value = "";
}
