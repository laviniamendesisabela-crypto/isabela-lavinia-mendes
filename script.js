// Aguarda o carregamento do DOM para garantir que os elementos existem
document.addEventListener('DOMContentLoaded', () => {
    
    const btnCalcular = document.getElementById('btn-calcular');
    const inputArea = document.getElementById('area');
    const divResultado = document.getElementById('resultado');

    btnCalcular.addEventListener('click', () => {
        const area = parseFloat(inputArea.value);

        // Validação simples
        if (isNaN(area) || area <= 0) {
            divResultado.textContent = "Por favor, insira um tamanho de área válido maior que zero.";
            divResultado.style.backgroundColor = "#ffebee";
            divResultado.style.color = "#c62828";
            divResultado.classList.remove('hidden');
            return;
        }

        // Estimativa média: Irrigação comum gasta cerca de 10L por m² ao dia.
        // O gotejamento eficiente economiza cerca de 60% desse valor (6 litros salvos por m²/dia).
        const economiaPorM2 = 6; 
        const economiaTotal = area * economiaPorM2;

        // Exibe o resultado na tela
        divResultado.innerHTML = `🌱 Economia estimada: <strong>${economiaTotal.toFixed(0)} litros</strong> de água por dia!<br><small>Isso reduz significativamente o desperdício e protege os lençóis freáticos.</small>`;
        
        // Garante a estilização verde de sucesso caso tenha vindo de um erro anterior
        divResultado.style.backgroundColor = "#e8f5e9";
        divResultado.style.color = "#2e7d32";
        divResultado.classList.remove('hidden');
    });
});