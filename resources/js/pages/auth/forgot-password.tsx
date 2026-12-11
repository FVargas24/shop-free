import { Head, Link, useForm } from '@inertiajs/react';
import { Camera, Check, Copy, KeyRound, LoaderCircle, Mail, ShieldAlert } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface ForgotPasswordProps {
    status?: string;
    generatedPassword?: string | null;
    resetEmail?: string | null;
}

export default function ForgotPassword({
    status,
    generatedPassword = null,
    resetEmail = null,
}: ForgotPasswordProps) {
    const [copied, setCopied] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    const handleCopy = async () => {
        if (!generatedPassword) return;
        try {
            await navigator.clipboard.writeText(generatedPassword);
            setCopied(true);
            toast.success('Contraseña copiada al portapapeles');
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error('No se pudo copiar automáticamente. Tómale una captura de pantalla.');
        }
    };

    return (
        <AuthLayout
            title={generatedPassword ? 'Tu Nueva Contraseña' : 'Recuperar Contraseña'}
            description={
                generatedPassword
                    ? 'Guarda esta contraseña antes de salir de esta pantalla'
                    : 'Ingresa tu correo registrado y te generaremos una nueva contraseña al instante'
            }
        >
            <Head title="Recuperar Contraseña" />

            {status && (
                <div className="mb-4 rounded-xl bg-emerald-50 p-3 text-center text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    {status}
                </div>
            )}

            {generatedPassword ? (
                <div className="space-y-5">
                    <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/80 dark:bg-amber-950/30 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-xs">
                            <Camera className="h-4 w-4 shrink-0" />
                            <span>¡Toma una captura de pantalla ahora!</span>
                        </div>
                        <p className="text-[11px] text-amber-900/80 dark:text-amber-200/80 leading-relaxed">
                            Esta es tu nueva contraseña para <strong>{resetEmail}</strong>. Por seguridad, no se volverá a mostrar cuando salgas de aquí.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5 text-center space-y-3 shadow-xs">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                            Tu nueva contraseña
                        </span>
                        <div className="text-2xl sm:text-3xl font-mono font-black tracking-wider text-foreground select-all py-1">
                            {generatedPassword}
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCopy}
                            className="w-full h-10 rounded-xl text-xs font-bold gap-2"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-4 w-4 text-emerald-600" />
                                    <span>¡Contraseña copiada!</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="h-4 w-4" />
                                    <span>Copiar contraseña</span>
                                </>
                            )}
                        </Button>
                    </div>

                    <div className="flex items-start gap-2 text-[11px] text-muted-foreground px-1">
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5 text-sky-600" />
                        <span>
                            Luego de iniciar sesión, puedes cambiarla por la que prefieras desde Configuración → Contraseña.
                        </span>
                    </div>

                    <Button asChild className="w-full h-11 rounded-xl font-bold text-xs">
                        <Link href={route('login')}>Ir a Iniciar Sesión</Link>
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="text-xs font-bold flex items-center gap-1.5">
                                <Mail className="h-3.5 w-3.5 text-sky-500" />
                                Correo Electrónico
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoComplete="email"
                                value={data.email}
                                autoFocus
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="tu-correo@ejemplo.com"
                                className="h-11 rounded-xl text-xs"
                            />
                            <InputError message={errors.email} />
                        </div>

                        <Button className="w-full h-11 rounded-xl font-bold text-xs gap-2" disabled={processing}>
                            {processing ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                            ) : (
                                <KeyRound className="h-4 w-4" />
                            )}
                            <span>{processing ? 'Generando contraseña...' : 'Obtener nueva contraseña'}</span>
                        </Button>
                    </form>

                    <div className="text-muted-foreground text-center text-xs">
                        ¿Recordaste tu contraseña?{' '}
                        <TextLink href={route('login')} className="font-bold text-sky-600 dark:text-sky-400">
                            Iniciar sesión
                        </TextLink>
                    </div>
                </div>
            )}
        </AuthLayout>
    );
}
