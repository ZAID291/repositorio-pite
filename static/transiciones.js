// ===============================
// ANIMACION AL ENTRAR
// ===============================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});


// ===============================
// ANIMACION AL SALIR
// ===============================

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function(e){

        const url = this.getAttribute("href");

        // evitar enlaces externos o anclas
        if(!url || url.startsWith("#") || url.startsWith("http"))
            return;

        e.preventDefault();

        document.body.classList.remove("loaded");
        document.body.classList.add("fade-out");

        setTimeout(()=>{
            window.location.href = url;
        }, 400);
    });

});