# MonitorSat - Sistema de Gerenciamento e Monitoramento de Veículos

## 📋 Descrição

MonitorSat é um dashboard web completo para gerenciamento e monitoramento de frotas de veículos. O sistema fornece ferramentas integradas para rastreamento em tempo real, gerenciamento de viagens, manutenção preventiva e análise de desempenho.

## 🎯 Funcionalidades Principais

### Dashboard
- **KPIs em Tempo Real**: Exibe métricas importantes como veículos ativos, viagens em andamento e alertas
- **Gráficos Analíticos**: Visualização de dados com Chart.js
- **Atividades Recentes**: Acompanhamento de eventos e ocorrências
- **Alertas de Veículos**: Notificação de problemas críticos

### Gerenciamento de Veículos
- Cadastro e edição de veículos
- Status de cada veículo (em viagem, parado, manutenção)
- Monitoramento de combustível
- Histórico de utilização

### Gerenciamento de Viagens
- Criação e planejamento de viagens
- Acompanhamento em tempo real
- Status e progresso das rotas
- Histórico de viagens concluídas

### Gerenciamento de Motoristas
- Cadastro de motoristas
- Avaliação de desempenho
- Histórico de viagens
- Status de disponibilidade

### Manutenção Preventiva
- Registro de manutenções realizadas
- Agendamento de revisões
- Priorização de reparos
- Histórico de custos

### Registro de Ocorrências
- Registro de acidentes e infrações
- Categorização por severidade
- Rastreamento de soluções
- Impacto na pontuação de motoristas

### Relatórios e Análises
- Relatório de viagens
- Análise de consumo de combustível
- Desempenho de motoristas
- Histórico de manutenção

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Design responsivo e animações
- **JavaScript**: Lógica e interatividade
- **Chart.js**: Gráficos e visualizações
- **Font Awesome**: Ícones

## 📱 Responsividade

O dashboard é totalmente responsivo e funciona perfeitamente em:
- Desktop (1920px+)
- Tablets (768px - 1024px)
- Smartphones (320px - 767px)

## 🚀 Como Usar

### Instalação Local

1. Clone o repositório
```bash
git clone https://github.com/monitorsatreal-pixel/MonitorSat-.git
```

2. Abra o arquivo `index.html` em seu navegador

### Integração com Google Apps Script

Para integrar com Google Apps Script:

1. Copie o código do `index.html` para o Apps Script
2. Use a função `doGet()` para servir o HTML
3. Configure a autenticação conforme necessário

```javascript
function doGet() {
  return HtmlService.createHtmlOutput(html);
}
```

## 📊 Estrutura do Projeto

```
MonitorSat/
├── index.html          # Interface principal
├── styles.css          # Estilos e responsividade
├── script.js           # Lógica e funcionalidades
└── README.md           # Este arquivo
```

## 🎨 Paleta de Cores

- **Primária**: #3498db (Azul)
- **Sucesso**: #2ecc71 (Verde)
- **Aviso**: #f39c12 (Laranja)
- **Perigo**: #e74c3c (Vermelho)
- **Background**: #f5f5f5 (Cinza Claro)

## 🔧 Configuração e Customização

### Modificar Cores
Altere as variáveis CSS em `styles.css`:
```css
:root {
    --primary: #3498db;
    --success: #2ecc71;
    /* ... outras cores ... */
}
```

### Adicionar Novas Páginas
1. Adicione o HTML da página em `index.html`
2. Adicione o CSS correspondente em `styles.css`
3. Adicione a navegação no menu lateral
4. Implemente a função no `script.js`

## 📈 Próximas Melhorias

- [ ] Integração com banco de dados
- [ ] Autenticação de usuários
- [ ] Rastreamento GPS em tempo real
- [ ] Notificações por email/SMS
- [ ] Exportação de relatórios em PDF
- [ ] Sincronização mobile
- [ ] API REST
- [ ] Suporte multi-idioma

## 👨‍💻 Desenvolvido por

**MonitorSat Team**

## 📝 Licença

Este projeto está sob licença MIT.

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**Última atualização**: Junho 2024
