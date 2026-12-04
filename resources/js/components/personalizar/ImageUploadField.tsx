import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ImageUploadFieldProps {
    label: string;
    value: string;
    empresaSlug: string;
    onChange: (nextUrl: string) => void;
    placeholder?: string;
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
    placeholder = 'https://... o sube una imagen',
}: ImageUploadFieldProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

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

    return (
        <div className="grid gap-1.5">
            <Label className="text-[11px] font-semibold">{label}</Label>

            {value && (
                <div className="relative rounded-lg border border-border bg-muted/40 overflow-hidden h-20 flex items-center justify-center">
                    <img src={value} alt={label} className="h-full w-full object-cover" />
                    <button
                        type="button"
                        onClick={() => onChange('')}
                        className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/85 transition-colors"
                        title="Quitar imagen"
                    >
                        <Trash2 className="h-3 w-3" />
                    </button>
                </div>
            )}

            <div className="flex items-center gap-1.5">
                <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="h-8 text-xs flex-1"
                />
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleFileSelect}
                    className="hidden"
                />
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="h-8 px-2.5 text-xs gap-1.5 shrink-0"
                >
                    {uploading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                        <ImagePlus className="h-3.5 w-3.5" />
                    )}
                    <span>{uploading ? 'Subiendo...' : 'Subir'}</span>
                </Button>
            </div>
        </div>
    );
}
