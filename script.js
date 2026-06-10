// ==========================================================================
// 1. MAPEAMENTO DE ELEMENTOS DO DOM (INTERFACE)
// ==========================================================================
const trackerForm = document.querySelector('#tracker-form');
const lotInput = document.querySelector('#lot-input');
const errorMessageBox = document.querySelector('#error-message-box');
const resultSection = document.querySelector('#result-section');

// Elementos onde os dados do produto serão injetados dinamicamente
const productName = document.querySelector('#product-name');
const productBadge = document.querySelector('#product-badge');
const farmName = document.querySelector('#farm-name');
const productAward = document.querySelector('#product-award');

// ==========================================================================
// 2. BANCO DE DADOS SIMULADO (Cadeias de Excelência do Paraná)
// ==========================================================================
const databaseLotes = {
    "101": {
        nome: "Queijo Artesanal Curado",
        selo: "Prêmio Queijos do Paraná - Ouro",
        fazenda: "Estância das Oliveiras (Sulina - PR)",
        premio: "Eleito um dos 75 queijos de excelência do estado pelo rigor técnico e sanidade animal."
    },
    "102": {
        nome: "Café Especial Gourmet (Altitude)",
        selo: "Concurso Café Qualidade Paraná",
        fazenda: "Sítio São Roque (Tomazina - PR)",
        premio: "Destaque em colheita seletiva manual, prevenção ecológica de pragas e secagem suspensa."
    },
    "103": {
        nome: "Mel Orgânico de Flores Silvestres",
        selo: "Certificação Orgânica Oficial",
        fazenda: "Recanto das Abelhas (Prudentópolis - PR)",
        premio: "Produção 100% sustentável com preservação de mata nativa e biodiversidade local."
    },
    "104": {
        nome: "Corte de Carne Rastreável (Ovinos)",
        selo: "Selo de Sanidade Assegurada",
        fazenda: "Fazenda Horizonte (Castro - PR)",
        premio: "Garantia total de bem-estar animal e controle rigoroso contra enfermidades rurais."
    },
    "105": {
        nome: "Erva-Mate Sombreada Tradicional",
        selo: "Indicação Geográfica (IG)",
        fazenda: "Reserva Verde (São Mateus do Sul - PR)",
        premio: "Cultivo integrado à floresta de Araucárias com manejo sustentável e CAR regularizado."
    }
};

// ==========================================================================
// 3. FUNÇÕES AUXILIARES DE INTERFACE (UX)
// ==========================================================================

// Função para exibir mensagem de erro amigável DIRETAMENTE na tela
function mostrarErro(mensagem) {
    errorMessageBox.textContent = mensagem;
    errorMessageBox.removeAttribute('hidden');
    resultSection.setAttribute('hidden', 'true'); // Oculta resultados se houver erro
}

// Função para limpar feedbacks anteriores da tela
function limparMensagens() {
    errorMessageBox.setAttribute
