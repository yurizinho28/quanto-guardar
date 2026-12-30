window.addEventListener("DOMContentLoaded", () => {

    const bruto = document.getElementById("bruto");
    const percent = document.getElementById("percent");
    const result = document.getElementById("result");
    const calcButton = document.getElementById("calc");
    const footer = document.querySelector("footer");
    
    calcButton.addEventListener("click", () => {
        calc(bruto.value, percent.value);
    });

    function calc(bruto, percent) {
        const value = bruto * (percent / 100);
        
        const data = {
            guardar: value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
            gastar: (bruto - value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        };
    
        mostrarResultado(data);
    };
    
    function mostrarResultado(data) {
        result.innerHTML = `
        <p>Valor a guardar ${data.guardar}</p>
        <p>Valor a poder gastar ${data.gastar}</p>
        `
    };

    function getTime() {
        const year = new Date().getFullYear();

        footer.innerHTML = `<h2>© 2026-${year} Yuri Santos Brito. Todos os direitos reservados.</h2>`
    };

    getTime();
});