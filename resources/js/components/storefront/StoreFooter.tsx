interface StoreFooterProps {
    nombreEmpresa?: string;
}

export function StoreFooter({ nombreEmpresa }: StoreFooterProps) {
    return (
        <footer className="mt-14 pt-8 pb-12 border-t border-border/60 text-center space-y-2.5 px-4">
            <div className="flex items-center justify-center gap-2">
                <img src="/logo.svg" alt="MiraCode Logo" className="h-5 w-5 object-contain" />
                <span className="font-bold text-xs tracking-tight text-foreground">MiraCode</span>
            </div>
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                <span>Creado con</span>
                <a
                    href="https://miracode.org"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-foreground hover:underline underline-offset-4"
                >
                    MiraCode
                </a>
                <span>• Plataforma de Comercio Digital</span>
            </p>
            <p className="text-[11px] text-muted-foreground/70">
                © {new Date().getFullYear()} {nombreEmpresa || 'Tienda'}. Todos los derechos reservados.
            </p>
        </footer>
    );
}
