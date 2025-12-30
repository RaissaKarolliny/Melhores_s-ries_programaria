document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault(); // impede redirecionamento

    fetch("https://formsubmit.co/raissateixeir4@gmail.com", {
        method: "POST",
        body: new FormData(this)
    })
    .then(() => {
        alert("Obrigada! 💜 Seu feedback foi enviado com sucesso.");
        this.reset(); // limpa os campos
    })
    .catch(() => {
        alert("Erro ao enviar. Tente novamente.");
    });
});
