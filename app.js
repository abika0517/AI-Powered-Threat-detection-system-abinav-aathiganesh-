// Cybersecurity Platform JavaScript
class CyberSecurityDashboard {
    constructor() {
        this.currentModule = 'dashboard';
        this.charts = {};
        this.realTimeData = {
            threats: [],
            networkTraffic: [],
            lastUpdate: new Date()
        };
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.initializeCharts();
        this.setupModals();
        this.startRealTimeUpdates();
        this.setupInteractiveElements();
    }

    // Navigation Setup
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        const modules = document.querySelectorAll('.module');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const targetModule = item.dataset.module;
                
                // Update navigation active state
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                
                // Update module visibility
                modules.forEach(module => {
                    module.classList.remove('active');
                    if (module.id === targetModule) {
                        module.classList.add('active');
                    }
                });
                
                this.currentModule = targetModule;
                this.onModuleChange(targetModule);
            });
        });
    }

    // Initialize Charts
    initializeCharts() {
        this.initThreatChart();
        this.initNetworkChart();
    }

    initThreatChart() {
        const ctx = document.getElementById('threatChart');
        if (!ctx) return;

        const threatData = {
            labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
            datasets: [{
                label: 'Threats Detected',
                data: [12, 8, 24, 18, 32, 15],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                fill: true,
                tension: 0.4
            }, {
                label: 'Threats Blocked',
                data: [11, 7, 23, 17, 30, 14],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4
            }]
        };

        this.charts.threatChart = new Chart(ctx, {
            type: 'line',
            data: threatData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#e2e8f0'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#94a3b8'
                        },
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        }
                    },
                    y: {
                        ticks: {
                            color: '#94a3b8'
                        },
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        }
                    }
                }
            }
        });
    }

    initNetworkChart() {
        const ctx = document.getElementById('networkChart');
        if (!ctx) return;

        const networkData = {
            labels: ['9:00', '9:15', '9:30', '9:45', '10:00', '10:15'],
            datasets: [{
                label: 'Inbound Traffic (MB)',
                data: [45, 52, 48, 61, 55, 58],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                fill: true
            }, {
                label: 'Outbound Traffic (MB)',
                data: [38, 42, 35, 48, 41, 44],
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                fill: true
            }]
        };

        this.charts.networkChart = new Chart(ctx, {
            type: 'line',
            data: networkData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#e2e8f0'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#94a3b8'
                        },
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        }
                    },
                    y: {
                        ticks: {
                            color: '#94a3b8'
                        },
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        }
                    }
                }
            }
        });
    }

    // Modal Setup
    setupModals() {
        const modal = document.getElementById('alertModal');
        const closeBtn = document.querySelector('.modal-close');
        
        // Close modal events
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        }

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
        });
    }

    // Setup Interactive Elements
    setupInteractiveElements() {
        this.setupButtonActions();
        this.setupAlertClickHandlers();
        this.setupTableInteractions();
    }

    setupButtonActions() {
        // Primary action buttons
        document.querySelectorAll('.btn--primary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handlePrimaryAction(btn);
            });
        });

        // Secondary action buttons
        document.querySelectorAll('.btn--secondary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleSecondaryAction(btn);
            });
        });

        // Outline buttons
        document.querySelectorAll('.btn--outline').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleOutlineAction(btn);
            });
        });
    }

    setupAlertClickHandlers() {
        // Alert indicator in header
        const alertIndicator = document.querySelector('.alert-indicator');
        if (alertIndicator) {
            alertIndicator.addEventListener('click', () => {
                this.showAlertModal();
            });
        }

        // Threat feed items
        document.querySelectorAll('.feed-item').forEach(item => {
            item.addEventListener('click', () => {
                this.showAlertModal();
            });
        });
    }

    setupTableInteractions() {
        // Make table rows clickable for detailed view
        document.querySelectorAll('.incidents-table tbody tr, .vuln-table tbody tr').forEach(row => {
            row.style.cursor = 'pointer';
            row.addEventListener('click', () => {
                this.showDetailModal(row);
            });
        });
    }

    // Action Handlers
    handlePrimaryAction(button) {
        const buttonText = button.textContent.trim();
        
        switch (buttonText) {
            case 'Implement':
                this.implementRecommendation(button);
                break;
            case 'Investigate':
                this.investigateThreat(button);
                break;
            case 'Fix Now':
                this.fixVulnerability(button);
                break;
            case 'Start New Scan':
                this.startSecurityScan(button);
                break;
            case 'Take Action':
                this.takeComplianceAction(button);
                break;
            case 'Generate Monthly Report':
                this.generateReport('monthly');
                break;
            case 'Upgrade Plan':
                this.upgradePlan();
                break;
            default:
                this.showNotification(`${buttonText} action initiated`, 'success');
        }
    }

    handleSecondaryAction(button) {
        const buttonText = button.textContent.trim();
        
        switch (buttonText) {
            case 'Review':
                this.reviewItem(button);
                break;
            case 'Schedule':
                this.scheduleAction(button);
                break;
            case 'Configure':
                this.configureSettings(button);
                break;
            case 'Update Payment Method':
                this.updatePayment();
                break;
            default:
                this.showNotification(`${buttonText} action initiated`, 'info');
        }
    }

    handleOutlineAction(button) {
        const buttonText = button.textContent.trim();
        
        switch (buttonText) {
            case 'Monitor':
                this.monitorThreat(button);
                break;
            case 'Download Invoice':
                this.downloadInvoice();
                break;
            case 'Export Compliance Data':
                this.exportComplianceData();
                break;
            case 'Contact Support':
                this.contactSupport();
                break;
            default:
                this.showNotification(`${buttonText} action initiated`, 'info');
        }
    }

    // Specific Action Methods
    implementRecommendation(button) {
        const recommendationItem = button.closest('.recommendation-item');
        const text = recommendationItem.querySelector('.recommendation-text').textContent;
        
        button.textContent = 'Implementing...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'Implemented';
            button.classList.remove('btn--primary');
            button.classList.add('btn--secondary');
            this.showNotification(`Security recommendation implemented: ${text}`, 'success');
        }, 2000);
    }

    investigateThreat(button) {
        const feedItem = button.closest('.feed-item');
        const threatDesc = feedItem.querySelector('.threat-description').textContent;
        
        button.textContent = 'Investigating...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'View Details';
            button.classList.remove('btn--primary');
            button.classList.add('btn--secondary');
            this.showNotification(`Investigation started: ${threatDesc}`, 'info');
        }, 1500);
    }

    fixVulnerability(button) {
        const row = button.closest('tr');
        const vulnName = row.cells[0].textContent;
        
        button.textContent = 'Fixing...';
        button.disabled = true;
        
        setTimeout(() => {
            row.style.opacity = '0.6';
            button.textContent = 'Fixed';
            button.classList.remove('btn--primary');
            button.classList.add('btn--secondary');
            this.showNotification(`Vulnerability fixed: ${vulnName}`, 'success');
        }, 3000);
    }

    startSecurityScan(button) {
        button.textContent = 'Scanning...';
        button.disabled = true;
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            button.textContent = `Scanning... ${Math.min(100, Math.round(progress))}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                button.textContent = 'Scan Complete';
                button.disabled = false;
                this.showNotification('Security scan completed successfully', 'success');
                
                setTimeout(() => {
                    button.textContent = 'Start New Scan';
                }, 3000);
            }
        }, 200);
    }

    takeComplianceAction(button) {
        const actionItem = button.closest('.action-item');
        const description = actionItem.querySelector('.action-description').textContent;
        
        button.textContent = 'Processing...';
        button.disabled = true;
        
        setTimeout(() => {
            actionItem.style.opacity = '0.6';
            button.textContent = 'Completed';
            button.classList.remove('btn--primary');
            button.classList.add('btn--secondary');
            this.showNotification(`Compliance action completed: ${description}`, 'success');
        }, 2500);
    }

    generateReport(type) {
        this.showNotification(`Generating ${type} compliance report...`, 'info');
        
        setTimeout(() => {
            this.showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated and downloaded`, 'success');
        }, 2000);
    }

    upgradePlan() {
        this.showNotification('Redirecting to plan upgrade page...', 'info');
    }

    reviewItem(button) {
        this.showNotification('Opening review panel...', 'info');
    }

    scheduleAction(button) {
        this.showNotification('Opening scheduling interface...', 'info');
    }

    configureSettings(button) {
        this.showNotification('Opening configuration panel...', 'info');
    }

    updatePayment() {
        this.showNotification('Redirecting to payment settings...', 'info');
    }

    monitorThreat(button) {
        const feedItem = button.closest('.feed-item');
        const threatDesc = feedItem.querySelector('.threat-description').textContent;
        
        button.textContent = 'Monitoring';
        button.disabled = true;
        this.showNotification(`Added to monitoring queue: ${threatDesc}`, 'info');
    }

    downloadInvoice() {
        this.showNotification('Downloading latest invoice...', 'info');
    }

    exportComplianceData() {
        this.showNotification('Exporting compliance data...', 'info');
        
        setTimeout(() => {
            this.showNotification('Compliance data exported successfully', 'success');
        }, 1500);
    }

    contactSupport() {
        this.showNotification('Opening support chat...', 'info');
    }

    // Modal Methods
    showAlertModal() {
        const modal = document.getElementById('alertModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    showDetailModal(row) {
        // This would show detailed information about the clicked row
        const type = row.closest('table').classList.contains('incidents-table') ? 'incident' : 'vulnerability';
        this.showNotification(`Opening detailed ${type} information...`, 'info');
    }

    // Real-time Updates
    startRealTimeUpdates() {
        // Update threat counts every 30 seconds
        setInterval(() => {
            this.updateThreatCounts();
        }, 30000);

        // Update charts every 60 seconds
        setInterval(() => {
            this.updateCharts();
        }, 60000);

        // Simulate new threats every 45 seconds
        setInterval(() => {
            this.simulateNewThreat();
        }, 45000);

        // Update timestamps
        setInterval(() => {
            this.updateTimestamps();
        }, 60000);
    }

    updateThreatCounts() {
        // Simulate small changes in threat counts
        const threatCountElement = document.querySelector('.threats .metric-value');
        if (threatCountElement) {
            let currentCount = parseInt(threatCountElement.textContent.replace(',', ''));
            let newCount = currentCount + Math.floor(Math.random() * 5);
            threatCountElement.textContent = newCount.toLocaleString();
        }

        // Update blocked count
        const blockedElement = document.querySelector('.threats .metric-subvalue');
        if (blockedElement) {
            const threatCount = parseInt(document.querySelector('.threats .metric-value').textContent.replace(',', ''));
            const blockedCount = Math.floor(threatCount * (0.95 + Math.random() * 0.04));
            const percentage = ((blockedCount / threatCount) * 100).toFixed(1);
            blockedElement.textContent = `${blockedCount.toLocaleString()} blocked (${percentage}%)`;
        }
    }

    updateCharts() {
        // Update threat chart with new data point
        if (this.charts.threatChart) {
            const chart = this.charts.threatChart;
            const newTime = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
            
            chart.data.labels.push(newTime);
            chart.data.labels.shift(); // Remove first element
            
            chart.data.datasets[0].data.push(Math.floor(Math.random() * 30) + 10);
            chart.data.datasets[0].data.shift();
            
            chart.data.datasets[1].data.push(Math.floor(Math.random() * 28) + 8);
            chart.data.datasets[1].data.shift();
            
            chart.update('none');
        }

        // Update network chart
        if (this.charts.networkChart) {
            const chart = this.charts.networkChart;
            const newTime = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
            
            chart.data.labels.push(newTime);
            chart.data.labels.shift();
            
            chart.data.datasets[0].data.push(Math.floor(Math.random() * 30) + 40);
            chart.data.datasets[0].data.shift();
            
            chart.data.datasets[1].data.push(Math.floor(Math.random() * 25) + 30);
            chart.data.datasets[1].data.shift();
            
            chart.update('none');
        }
    }

    simulateNewThreat() {
        const threatTypes = ['Phishing Email', 'Malware Detection', 'Suspicious Network Activity', 'DDoS Attempt', 'Brute Force Attack'];
        const severities = ['High', 'Critical', 'Medium'];
        const statuses = ['Blocked', 'Quarantined', 'Monitoring'];
        
        const newThreat = {
            type: threatTypes[Math.floor(Math.random() * threatTypes.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            status: statuses[Math.floor(Math.random() * statuses.length)],
            confidence: Math.floor(Math.random() * 30) + 70,
            time: new Date().toLocaleTimeString('en-US', { hour12: false })
        };

        // Update alert count in header
        const alertCount = document.querySelector('.alert-count');
        if (alertCount) {
            let count = parseInt(alertCount.textContent);
            alertCount.textContent = count + 1;
        }

        // Add to threat feed if on threat detection page
        this.addToThreatFeed(newThreat);
        
        // Show notification
        this.showNotification(`New ${newThreat.severity.toLowerCase()} threat detected: ${newThreat.type}`, 'warning');
    }

    addToThreatFeed(threat) {
        const threatFeed = document.querySelector('.threat-feed');
        if (!threatFeed) return;

        const feedItem = document.createElement('div');
        feedItem.className = 'feed-item';
        feedItem.innerHTML = `
            <span class="timestamp">${threat.time}</span>
            <span class="threat-indicator ${threat.severity.toLowerCase()}">${threat.severity.toUpperCase()}</span>
            <span class="threat-description">${threat.type} detected from network monitoring</span>
            <button class="btn btn--primary btn--sm">Investigate</button>
        `;

        // Add click handler for new investigate button
        const button = feedItem.querySelector('.btn');
        button.addEventListener('click', () => {
            this.investigateThreat(button);
        });

        threatFeed.insertBefore(feedItem, threatFeed.firstChild);

        // Remove last item if more than 5 items
        if (threatFeed.children.length > 5) {
            threatFeed.removeChild(threatFeed.lastChild);
        }
    }

    updateTimestamps() {
        // Update "Last updated" timestamps
        document.querySelectorAll('[data-timestamp]').forEach(element => {
            const minutesAgo = Math.floor(Math.random() * 5) + 1;
            element.textContent = `${minutesAgo} minute${minutesAgo > 1 ? 's' : ''} ago`;
        });
    }

    // Module Change Handler
    onModuleChange(moduleName) {
        // Trigger any module-specific initialization
        switch (moduleName) {
            case 'network-monitoring':
                if (!this.charts.networkChart) {
                    setTimeout(() => this.initNetworkChart(), 100);
                }
                break;
            case 'dashboard':
                if (!this.charts.threatChart) {
                    setTimeout(() => this.initThreatChart(), 100);
                }
                break;
        }
    }

    // Notification System
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    min-width: 300px;
                    padding: 1rem;
                    border-radius: 0.5rem;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                    z-index: 1001;
                    animation: slideIn 0.3s ease-out;
                }
                
                .notification--success {
                    background: linear-gradient(135deg, #065f46, #047857);
                    border-left: 4px solid #10b981;
                }
                
                .notification--error {
                    background: linear-gradient(135deg, #7f1d1d, #991b1b);
                    border-left: 4px solid #ef4444;
                }
                
                .notification--warning {
                    background: linear-gradient(135deg, #78350f, #92400e);
                    border-left: 4px solid #f59e0b;
                }
                
                .notification--info {
                    background: linear-gradient(135deg, #1e3a8a, #1d4ed8);
                    border-left: 4px solid #3b82f6;
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                }
                
                .notification-message {
                    color: #f9fafb;
                    font-weight: 500;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: #f9fafb;
                    font-size: 1.25rem;
                    cursor: pointer;
                    padding: 0;
                    opacity: 0.7;
                    transition: opacity 0.2s;
                }
                
                .notification-close:hover {
                    opacity: 1;
                }
                
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(styles);
        }

        // Add to document
        document.body.appendChild(notification);

        // Close button handler
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.closeNotification(notification);
        });

        // Auto-close after 5 seconds
        setTimeout(() => {
            this.closeNotification(notification);
        }, 5000);
    }

    closeNotification(notification) {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.cyberSecurityDashboard = new CyberSecurityDashboard();
});

// Add some additional utility functions
function formatNumber(num) {
    return num.toLocaleString();
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

function getRandomThreatData() {
    return {
        malware: Math.floor(Math.random() * 100) + 450,
        phishing: Math.floor(Math.random() * 80) + 320,
        ddos: Math.floor(Math.random() * 50) + 100,
        ransomware: Math.floor(Math.random() * 30) + 60
    };
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CyberSecurityDashboard;
}