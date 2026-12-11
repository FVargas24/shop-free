import { MessageCircle } from 'lucide-react';

interface FloatingWhatsappButtonProps {
    celular?: string;
    nombreEmpresa?: string;
    hasMobileCartBar?: boolean;
    isPreview?: boolean;
}

export function FloatingWhatsappButton({
    celular,
    nombreEmpresa,
    hasMobileCartBar = false,
    isPreview = false,
}: FloatingWhatsappButtonProps) {
    if (!celular?.trim()) {
        return null;
    }

    const cleanPhone = celular.replace(/\D/g, '');
    if (!cleanPhone) {
        return null;
    }

    const message = encodeURIComponent(
        `Hola ${nombreEmpresa || ''}, te escribo desde tu catálogo online.`,
    );

    return (
        <a
            href={`https://wa.me/${cleanPhone}?text=${message}`}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
                if (isPreview) e.preventDefault();
            }}
            aria-label="Consultar por WhatsApp"
            className={`${isPreview ? 'sticky ml-auto mr-4 mb-4 w-fit' : 'fixed right-5 z-30'} ${
                !isPreview && hasMobileCartBar ? 'bottom-20 sm:bottom-6' : !isPreview ? 'bottom-5 sm:bottom-6' : ''
            } inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-xs font-bold shadow-lg transition-transform hover:scale-105`}
        >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp</span>
        </a>
    );
}
