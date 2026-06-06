// =============================================
// Shopee Affiliate Manager - JavaScript
// =============================================

// Store key
const STORAGE_KEY = 'shopee_affiliate_links';

// DOM Elements
const form = document.getElementById('affiliateForm');
const productLinkInput = document.getElementById('productLink');
const affiliateIdInput = document.getElementById('affiliateId');
const productNameInput = document.getElementById('productName');
const linksList = document.getElementById('linksList');
const totalLinksSpan = document.getElementById('totalLinks');
const totalClicksSpan = document.getElementById('totalClicks');
const avgClicksSpan = document.getElementById('avgClicks');
const refreshBtn = document.getElementById('refreshBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const exportBtn = document.getElementById('exportBtn');
const toastElement = document.getElementById('successToast');
const toastMessage = document.getElementById('toastMessage');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadAffiliateIdFromStorage();
    renderLinks();
    updateStatistics();

    // Event Listeners
    form.addEventListener('submit', handleFormSubmit);
    refreshBtn.addEventListener('click', renderLinks);
    clearAllBtn.addEventListener('click', handleClearAll);
    exportBtn.addEventListener('click', handleExport);

    // Auto-save affiliate ID
    affiliateIdInput.addEventListener('change', saveAffiliateIdToStorage);
});

// =============================================
// LocalStorage Functions
// =============================================

// Get all links from LocalStorage
function getAllLinks() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// Save links to LocalStorage
function saveLinks(links) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

// Save Affiliate ID to LocalStorage
function saveAffiliateIdToStorage() {
    const affiliateId = affiliateIdInput.value.trim();
    if (affiliateId) {
        localStorage.setItem('shopee_affiliate_id', affiliateId);
    }
}

// Load Affiliate ID from LocalStorage
function loadAffiliateIdFromStorage() {
    const savedAffiliateId = localStorage.getItem('shopee_affiliate_id');
    if (savedAffiliateId) {
        affiliateIdInput.value = savedAffiliateId;
    }
}

// =============================================
// Affiliate Link Functions
// =============================================

// Extract product ID from Shopee URL
function extractProductId(url) {
    try {
        const urlObj = new URL(url);
        const pathname = urlObj.pathname;
        
        // Shopee URL format: /[product-name]-i.[seller-id].[product-id]
        // or /[product-name]-i[product-id]
        const match = pathname.match(/\.i\.(\d+)$/);
        if (match) {
            return match[1];
        }
        
        // Alternative format
        const match2 = pathname.match(/\.i(\d+)(?:[?#]|$)/);
        if (match2) {
            return match2[1];
        }
        
        return null;
    } catch (error) {
        console.error('Error extracting product ID:', error);
        return null;
    }
}

// Create affiliate link
function createAffiliateLink(productLink, affiliateId) {
    try {
        const productId = extractProductId(productLink);
        
        if (!productId) {
            throw new Error('Không thể trích xuất ID sản phẩm từ link');
        }

        // Create affiliate link format
        // Using Shopee affiliate parameters
        const affiliateLink = `${productLink}${productLink.includes('?') ? '&' : '?'}affiliateid=${encodeURIComponent(affiliateId)}`;
        
        return affiliateLink;
    } catch (error) {
        console.error('Error creating affiliate link:', error);
        return null;
    }
}

// =============================================
// Form Handling
// =============================================

function handleFormSubmit(event) {
    event.preventDefault();

    const productLink = productLinkInput.value.trim();
    const affiliateId = affiliateIdInput.value.trim();
    const productName = productNameInput.value.trim() || 'Sản phẩm không tên';

    // Validation
    if (!productLink) {
        showToast('Vui lòng nhập link sản phẩm', 'error');
        return;
    }

    if (!affiliateId) {
        showToast('Vui lòng nhập Affiliate ID', 'error');
        return;
    }

    try {
        // Validate URL
        new URL(productLink);
    } catch (error) {
        showToast('Link sản phẩm không hợp lệ', 'error');
        return;
    }

    // Create affiliate link
    const affiliateLink = createAffiliateLink(productLink, affiliateId);

    if (!affiliateLink) {
        showToast('Không thể tạo link Affiliate. Vui lòng kiểm tra lại link sản phẩm', 'error');
        return;
    }

    // Get existing links
    const links = getAllLinks();

    // Create new link object
    const newLink = {
        id: Date.now(),
        productName: productName,
        originalLink: productLink,
        affiliateLink: affiliateLink,
        affiliateId: affiliateId,
        clicks: 0,
        createdAt: new Date().toISOString(),
    };

    // Add to links array
    links.unshift(newLink);

    // Save to LocalStorage
    saveLinks(links);

    // Show success message
    showToast('✓ Tạo link Affiliate thành công!');

    // Reset form
    form.reset();
    productNameInput.focus();

    // Render links
    renderLinks();
    updateStatistics();
}

// =============================================
// Rendering Functions
// =============================================

function renderLinks() {
    const links = getAllLinks();

    if (links.length === 0) {
        linksList.innerHTML = `
            <div class="alert alert-secondary text-center py-5" role="alert">
                <i class="bi bi-inbox" style="font-size: 3rem; color: #999;"></i>
                <p class="mt-3 mb-0" style="color: #999;">
                    Chưa có link nào. Tạo link affiliate đầu tiên của bạn!
                </p>
            </div>
        `;
        return;
    }

    linksList.innerHTML = links.map(link => renderLinkItem(link)).join('');

    // Add event listeners to buttons
    addLinkItemEventListeners(links);
}

function renderLinkItem(link) {
    const createdDate = new Date(link.createdAt).toLocaleDateString('vi-VN');
    const createdTime = new Date(link.createdAt).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit'
    });

    return `
        <div class="link-item" data-link-id="${link.id}">
            <div class="link-item-title">
                <i class="bi bi-shop text-danger"></i> ${escapeHtml(link.productName)}
            </div>

            <div class="link-item-url" title="${link.affiliateLink}">
                ${link.affiliateLink}
            </div>

            <div class="link-item-stats">
                <div class="stat-badge">
                    <i class="bi bi-cursor-fill text-primary"></i>
                    <span><strong>${link.clicks}</strong> lần click</span>
                </div>
                <div class="stat-badge">
                    <i class="bi bi-calendar-event text-secondary"></i>
                    <span>${createdDate}</span>
                </div>
                <div class="stat-badge">
                    <i class="bi bi-clock text-info"></i>
                    <span>${createdTime}</span>
                </div>
            </div>

            <div class="link-item-actions">
                <button class="btn btn-copy" data-link-id="${link.id}" title="Sao chép link">
                    <i class="bi bi-clipboard"></i> Sao Chép
                </button>
                <button class="btn btn-click" data-link-id="${link.id}" title="Truy cập link">
                    <i class="bi bi-box-arrow-up-right"></i> Truy Cập
                </button>
                <button class="btn btn-delete" data-link-id="${link.id}" title="Xóa link">
                    <i class="bi bi-trash"></i> Xóa
                </button>
            </div>
        </div>
    `;
}

function addLinkItemEventListeners(links) {
    // Copy button
    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const linkId = parseInt(e.currentTarget.dataset.linkId);
            const link = links.find(l => l.id === linkId);
            if (link) {
                copyToClipboard(link.affiliateLink, e.currentTarget);
            }
        });
    });

    // Open link button
    document.querySelectorAll('.btn-click').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const linkId = parseInt(e.currentTarget.dataset.linkId);
            const link = links.find(l => l.id === linkId);
            if (link) {
                handleLinkClick(linkId);
                window.open(link.affiliateLink, '_blank');
            }
        });
    });

    // Delete button
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const linkId = parseInt(e.currentTarget.dataset.linkId);
            handleDeleteLink(linkId);
        });
    });
}

// =============================================
// Link Actions
// =============================================

function copyToClipboard(text, button) {
    // Use modern clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            // Animate button
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="bi bi-check-circle"></i> Đã Sao Chép!';
            button.classList.add('copy-animation');

            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('copy-animation');
            }, 2000);

            showToast('✓ Link đã được sao chép vào clipboard!');
        }).catch(() => {
            // Fallback
            fallbackCopy(text, button);
        });
    } else {
        fallbackCopy(text, button);
    }
}

function fallbackCopy(text, button) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    const originalText = button.innerHTML;
    button.innerHTML = '<i class="bi bi-check-circle"></i> Đã Sao Chép!';
    button.classList.add('copy-animation');

    setTimeout(() => {
        button.innerHTML = originalText;
        button.classList.remove('copy-animation');
    }, 2000);

    showToast('✓ Link đã được sao chép!');
}

function handleLinkClick(linkId) {
    const links = getAllLinks();
    const linkIndex = links.findIndex(l => l.id === linkId);

    if (linkIndex !== -1) {
        links[linkIndex].clicks += 1;
        saveLinks(links);
        updateStatistics();
    }
}

function handleDeleteLink(linkId) {
    if (confirm('Bạn có chắc chắn muốn xóa link này?')) {
        const links = getAllLinks();
        const filteredLinks = links.filter(l => l.id !== linkId);
        saveLinks(filteredLinks);
        renderLinks();
        updateStatistics();
        showToast('✓ Link đã bị xóa!');
    }
}

// =============================================
// Statistics Functions
// =============================================

function updateStatistics() {
    const links = getAllLinks();

    const totalLinks = links.length;
    const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);
    const avgClicks = totalLinks > 0 ? Math.round(totalClicks / totalLinks * 100) / 100 : 0;

    totalLinksSpan.textContent = totalLinks;
    totalClicksSpan.textContent = totalClicks;
    avgClicksSpan.textContent = avgClicks.toFixed(1);
}

// =============================================
// Utility Functions
// =============================================

function handleClearAll() {
    if (confirm('Bạn có chắc chắn muốn xóa TẤT CẢ link? Hành động này không thể hoàn tác!')) {
        localStorage.removeItem(STORAGE_KEY);
        renderLinks();
        updateStatistics();
        showToast('✓ Tất cả link đã bị xóa!');
    }
}

function handleExport() {
    const links = getAllLinks();

    if (links.length === 0) {
        showToast('Không có link nào để xuất!', 'error');
        return;
    }

    // Create CSV content
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Tên Sản Phẩm,Link Gốc,Link Affiliate,Affiliate ID,Lần Click,Ngày Tạo\n';

    links.forEach(link => {
        const row = [
            `"${link.productName}"`,
            `"${link.originalLink}"`,
            `"${link.affiliateLink}"`,
            link.affiliateId,
            link.clicks,
            new Date(link.createdAt).toLocaleString('vi-VN')
        ].join(',');
        csvContent += row + '\n';
    });

    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `shopee_affiliate_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('✓ Dữ liệu đã được xuất!');
}

function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    
    // Update toast styling based on type
    const toast = new bootstrap.Toast(toastElement);
    const toastHeader = toastElement.querySelector('.toast-header');
    
    if (type === 'error') {
        toastHeader.className = 'toast-header bg-danger text-white';
    } else {
        toastHeader.className = 'toast-header bg-success text-white';
    }
    
    toast.show();
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// =============================================
// Debug Functions (for testing)
// =============================================

window.debugClearStorage = function() {
    localStorage.removeItem(STORAGE_KEY);
    console.log('Storage cleared');
    location.reload();
};

window.debugAddSampleData = function() {
    const sampleLinks = [
        {
            id: Date.now() - 10000,
            productName: 'Điện thoại Samsung Galaxy A15',
            originalLink: 'https://shopee.vn/%C4%90i%E1%BB%87n-tho%E1%BA%A1i-Samsung-Galaxy-A15-i.123456789.987654321',
            affiliateLink: 'https://shopee.vn/%C4%90i%E1%BB%87n-tho%E1%BA%A1i-Samsung-Galaxy-A15-i.123456789.987654321?affiliateid=affiliate123',
            affiliateId: 'affiliate123',
            clicks: 12,
            createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
            id: Date.now() - 5000,
            productName: 'Laptop ASUS Vivobook',
            originalLink: 'https://shopee.vn/Laptop-ASUS-Vivobook-i.123456789.987654322',
            affiliateLink: 'https://shopee.vn/Laptop-ASUS-Vivobook-i.123456789.987654322?affiliateid=affiliate123',
            affiliateId: 'affiliate123',
            clicks: 5,
            createdAt: new Date(Date.now() - 43200000).toISOString(),
        }
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleLinks));
    console.log('Sample data added');
    location.reload();
};
