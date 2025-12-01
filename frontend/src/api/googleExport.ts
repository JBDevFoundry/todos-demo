const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api';

export interface ExportResult {
    message: string;
    fileId?: string;
    fileUrl?: string;
    spreadsheetId: string;
    url?: string;
}

export async function exportToDrive(accessToken: string | null): Promise<ExportResult> {
    if (!accessToken) {
        throw new Error('Access token is required');
    }

    const response = await fetch(`${API_URL}/google/export/drive`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to export to Drive');
    }

    return response.json();
}

export async function exportToSheets(accessToken: string | null): Promise<ExportResult> {
    if (!accessToken) {
        throw new Error('Access token is required');
    }

    const response = await fetch(`${API_URL}/google/export/sheets`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to export to Sheets');
    }

    return response.json();
}