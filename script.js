// Page Navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    event.target.closest('.nav-item').classList.add('active');

    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'veiculos': 'Gerenciamento de Veículos',
        'viagens': 'Gerenciamento de Viagens',
        'motoristas': 'Gerenciamento de Motoristas',
        'manutencao': 'Gerenciamento de Manutenção',
        'ocorrencias': 'Registro de Ocorrências',
        'relatorios': 'Relatórios e Análises'
    };
    document.getElementById('page-title').textContent = titles[pageId] || 'Dashboard';
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Show vehicle details
function showVehicleDetails(vehicleId) {
    alert(`Detalhes do veículo: ${vehicleId}`);
    // In a real application, this would open a detailed view
}

// Filter trips
function filterTrips() {
    const status = document.getElementById('tripStatusFilter').value;
    // In a real application, this would filter the trips list
    alert(`Filtrando viagens por status: ${status || 'Todos'}`);
}

// Generate report
function generateReport() {
    const dateFrom = document.getElementById('reportDateFrom').value;
    const dateTo = document.getElementById('reportDateTo').value;
    
    if (!dateFrom || !dateTo) {
        alert('Por favor, selecione as datas inicial e final');
        return;
    }
    
    alert(`Gerando relatório de ${dateFrom} a ${dateTo}`);
    // In a real application, this would generate and download the report
}

// Initialize charts when dashboard loads
function initializeCharts() {
    // Trip Status Chart
    const tripStatusCtx = document.getElementById('tripStatusChart');
    if (tripStatusCtx) {
        new Chart(tripStatusCtx, {
            type: 'doughnut',
            data: {
                labels: ['Concluídas', 'Em Andamento', 'Planejadas', 'Canceladas'],
                datasets: [{
                    data: [45, 15, 25, 5],
                    backgroundColor: [
                        '#2ecc71',
                        '#3498db',
                        '#f39c12',
                        '#e74c3c'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Fuel Chart
    const fuelCtx = document.getElementById('fuelChart');
    if (fuelCtx) {
        new Chart(fuelCtx, {
            type: 'line',
            data: {
                labels: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
                datasets: [{
                    label: 'Consumo de Combustível (litros)',
                    data: [120, 145, 130, 150, 140, 100, 80],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + 'L';
                            }
                        }
                    }
                }
            }
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeCharts();
    
    // Set default page
    const dashboardPage = document.getElementById('dashboard');
    if (dashboardPage) {
        dashboardPage.classList.add('active');
    }
});

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            console.log('Buscando:', query);
            // In a real application, this would perform a global search
        }
    });
}

// Real-time data update simulation
setInterval(() => {
    // Update KPI values periodically
    // This is a placeholder for real-time data updates
}, 5000);

// Export to PDF (placeholder)
function exportToPDF() {
    alert('Exportando para PDF...');
}

// Export to Excel (placeholder)
function exportToExcel() {
    alert('Exportando para Excel...');
}