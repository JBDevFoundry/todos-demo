import { useState } from "react";
import { exportToDrive, exportToSheets } from "../../api/googleExport";
import { Button } from "../atoms/Button";

interface ExportMenuProps {
    accessToken: string | null;
}

export function ExportMenu({ accessToken }: ExportMenuProps) {
    const [isExporting, setIsExporting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleExportDrive = async () => {
        if (!accessToken) {
            setError('Please sign in with Google first');
            return;
        }

        setIsExporting(true);
        setError(null);
        setSuccess(null);

        try {
            const result = await exportToDrive(accessToken);
            setSuccess(`Exported to Drive! 
                ${result.fileUrl ? `View file: ${result.fileUrl}` : ''}`)
        } catch (err) {
            setError(err instanceof Error ? err.message: 'Export failed');
        } finally {
            setIsExporting(false);
        }
    }

    const handleExportSheets = async () => {
        if (!accessToken) {
            setError('Please sign in with Google first');
            return;
        }

        setIsExporting(true);
        setError(null);
        setSuccess(null);

        try {
            const result = await exportToSheets(accessToken);
            setSuccess(`Exported to Sheets! ${result.url ? `View sheet: ${result.url}` : ''}`)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Export failed');
        } finally {
            setIsExporting(false);
        }
    }

    return(
        <div className='export-menu'>
            <h3>Export Menu</h3>
            <div className="export-buttons">
                <Button
                    onClick={handleExportDrive}
                    disabled={isExporting}
                    variant="primary"
                >
                    {isExporting ? '...Exporting' : 'Export To Google Drive' }
                </Button>
                <Button
                    onClick={handleExportSheets}
                    disabled={isExporting}
                    variant="primary"
                >
                    {isExporting ? '...Exporting' : 'Export To Google Sheets' }
                </Button>
                {error && <p className="error-text">{error}</p>}
                {success && <p className="success-text">{success}</p>}
            </div>
        </div>
    )
}