/**
 * Format number to Indonesian Rupiah currency.
 */
export function formatRupiah(amount) {
    if (amount === null || amount === undefined) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Format date to Indonesian locale.
 */
export function formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

/**
 * Format date to short format.
 */
export function formatDateShort(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
}

/**
 * Get month name in Indonesian.
 */
export function getMonthName(month) {
    const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return months[month - 1] || '';
}

/**
 * Bill type label
 */
export function billTypeLabel(type) {
    return type === 'security' ? 'Iuran Satpam' : 'Iuran Kebersihan';
}

/**
 * Bill status label and variant
 */
export function billStatusInfo(status) {
    const map = {
        paid: { label: 'Lunas', color: 'success' },
        unpaid: { label: 'Belum Lunas', color: 'danger' },
        partial: { label: 'Sebagian', color: 'warning' },
    };
    return map[status] || { label: status, color: 'neutral' };
}

/**
 * Resident type label
 */
export function residentTypeLabel(type) {
    return type === 'permanent' ? 'Tetap' : 'Kontrak';
}

/**
 * House occupancy status label
 */
export function occupancyLabel(status) {
    return status === 'occupied' ? 'Dihuni' : 'Kosong';
}

/**
 * Payment method label
 */
export function paymentMethodLabel(method) {
    const map = { cash: 'Tunai', transfer: 'Transfer', other: 'Lainnya' };
    return map[method] || method;
}
