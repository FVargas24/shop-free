import { ImagePlus, Loader2, Trash2, UploadCloud } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

import { Label } from '@/components/ui/label';

interface ImageUploadFieldProps {
    label: string;
    value: string;
    empresaSlug: string;
    onChange: (nextUrl: string) => void;
}

function getXsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export function ImageUploadField({
    label,
    value,
    empresaSlug,
    onChange,
}: ImageUploadFieldProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const uploadFile = async (file: File) => {
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('imagen', file);

            const response = await fetch(
                route('personalizar.imagen.upload', { empresa: empresaSlug }),
                {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {
                        Accept: 'application/json',
                        'X-XSRF-TOKEN': getXsrfToken(),
                    },
                    body: formData,
                },
            );

            const payload = await response.json();
            if (!response.ok) {
                const msg =
                    payload?.errors?.imagen?.[0] ||
                    payload?.message ||
                    'No se pudo subir la imagen.';
                toast.error(msg);
                return;
            }

            onChange(payload.url);
            toast.success('Imagen subida correctamente');
        } catch {
            toast.error('Error de red al subir la imagen.');
        } finally {
            setUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            uploadFile(file);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        if (uploading) return;
        const file = e.dataTransfer.files?.[0];
        if (file) {
            uploadFile(file);
        }
    };

    return (
        <div className="grid gap-1.5">
            <Label className="text-[11px] font-semibold">{label}</Label>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileSelect}
                className="hidden"
            />

            {value ? (
                <div className="relative rounded-xl border border-border bg-muted/30 overflow-hidden h-28 group">
                    <img src={value} alt={label} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                            type="button"
                            disabled={uploading}
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-zinc-900 text-[11px] font-bold shadow-sm hover:bg-zinc-100"
                        >
                            {uploading ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                                <ImagePlus className="h-3.5 w-3.5" />
                            )}
                            <span>Cambiar</span>
                        </button>
                        <button
                            type="button"
                            disabled={uploading}
                            onClick={() => onChange('')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-red-600 text-white text-[11px] font-bold shadow-sm hover:bg-red-700"
                            title="Quitar imagen"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Quitar</span>
                        </button>
                    </div>
                </div>
            ) : (
                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => !uploading && fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
                            e.preventDefault();
                            fileInputRef.current?.click();
                        }
                    }}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed p-4 text-center cursor-pointer transition-colors ${
                        isDragging
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/60 hover:bg-muted/40 bg-muted/15'
                    }`}
                >
                    <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        {uploading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <UploadCloud className="h-4 w-4" />
                        )}
                    </div>
                    <span className="text-xs font-semibold text-foreground">
                        {uploading ? 'Subiendo imagen...' : 'Toca aquí o arrastra tu foto'}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                        JPG, PNG o WEBP
                    </span>
                </div>
            )}
        </div>
    );
}
