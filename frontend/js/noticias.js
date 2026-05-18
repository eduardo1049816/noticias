function alternartema() {
    var body = document.body;

    if (body.classList.contains("claro")) {
        body.classList.remove("claro");
        body.classList.add("escuro");
    }
    else {
        body.classList.remove("escuro");
        body.classList.add("claro");
    }
}

function abrir_lightbox(element) {
    var lightbox = document.getElementById("lightbox");
    var lightbox_img = document.getElementById("lightbox-img");

    lightbox_img.src = element.src;
    lightbox.style.display = "flex";
}

function fechar_lightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function exibir_noticias() {
    var section = document.getElementById("noticias");

    var noticias = [
        {
            imagem: "../img/tecnologia.png",
            titulo: "Avanços da Inteligência Artificial no mercado",
            descricao: "A inteligência artificial vem revolucionando diversos setores da economia, automatizando processos e aumentando a produtividade das empresas. Ferramentas baseadas em IA estão sendo utilizadas para análise de dados, atendimento ao cliente e tomada de decisões estratégicas.",
            link: "https://openai.com/"
        },

        {
            imagem: "../img/sustentabilidade.png",
            titulo: "Sustentabilidade como diferencial competitivo",
            descricao: "Empresas que investem em práticas sustentáveis têm conquistado maior reconhecimento no mercado. A adoção de políticas ambientais e responsabilidade social fortalece a imagem da marca e contribui para um futuro mais sustentável.",
            link: "https://www.greenpeace.org/brasil/"
        },

        {
            imagem: "../img/ecommerce.png",
            titulo: "O crescimento do comércio eletrônico no Brasil",
            descricao: "O e-commerce apresentou um crescimento expressivo nos últimos anos, impulsionado pela digitalização e pelas mudanças nos hábitos de consumo. Pequenas e grandes empresas têm investido cada vez mais em plataformas online para ampliar suas vendas.",
            link: "https://www.magazineluiza.com.br/"
        },

        {
            imagem: "../img/ciberseguranca.png",
            titulo: "A importância da cibersegurança nas empresas",
            descricao: "Com o aumento das ameaças digitais, a proteção de dados se tornou prioridade para organizações de todos os portes. Investir em segurança da informação ajuda a prevenir ataques cibernéticos e garantir a confiança dos clientes.",
            link: "https://www.kaspersky.com.br/"
        }

    ];

    var html = "";

    noticias.forEach(noticia => {
        html += `
            <article class="noticia">
                <img src="${noticia.imagem}" onclick="abrir_lightbox(this)" alt="${noticia.titulo}">
                <h2>${noticia.titulo}</h2>
                <p>${noticia.descricao}</p>
                <a href="${noticia.link}">Leia mais</a>  
            </article>
        `;
    });

    section.innerHTML = html;
}