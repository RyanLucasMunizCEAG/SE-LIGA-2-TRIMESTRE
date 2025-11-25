function salvarNoticia() {
    let titulo = document.getElementById("titulo").value;
    let tema = document.getElementById("tema").value;
    let texto = document.getElementById("texto").value;

    if (titulo == "" || tema == "" || texto == "") {
        document.getElementById("msg").innerHTML = "Preencha tudo!";
        return;
    }

    let noticias = JSON.parse(localStorage.getItem("noticias") || "[]");

    noticias.push({ titulo: titulo, tema: tema, texto: texto });

    localStorage.setItem("noticias", JSON.stringify(noticias));

    document.getElementById("msg").innerHTML = "Notícia salva!";
}
