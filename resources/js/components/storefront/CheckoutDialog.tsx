import { useForm } from '@inertiajs/react';
import { CheckCircle2, ChevronRight, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import {
    COUNTRIES,
    DEPARTAMENTOS_BOLIVIA,
    type CartItem,
    type CountryConfig,
    type Empresa,
} from '@/components/storefront/types';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CheckoutDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    empresa: Empresa;
    cart: CartItem[];
    cartTotal: number;
    accentHex: string;
    onOrderSuccess: () => void;
}

export function CheckoutDialog({
    open,
    onOpenChange,
    empresa,
    cart,
    cartTotal,
    accentHex,
    onOrderSuccess,
}: CheckoutDialogProps) {
    const [selectedCountry, setSelectedCountry] = useState<CountryConfig>(COUNTRIES[0]);
    const [countrySearch, setCountrySearch] = useState('');
    const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
    const [phoneRaw, setPhoneRaw] = useState('');
    const [phoneError, setPhoneError] = useState<string | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        cliente: '',
        celular: '',
        departamento: 'Santa Cruz',
        pais: 'Bolivia',
        items: [] as { id: number; cantidad: number; talla: string | null; color: string | null }[],
    });

    useEffect(() => {
        setData(
            'items',
            cart.map((item) => ({
                id: item.id,
                cantidad: item.cantidad,
                talla: item.selectedTalla ?? null,
                color: item.selectedColor?.nombre ?? null,
            })),
        );
    }, [cart]);

    const filteredCountries = useMemo(() => {
        if (!countrySearch.trim()) return COUNTRIES;
        const q = countrySearch.toLowerCase();
        return COUNTRIES.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.dial.includes(q) ||
                c.code.toLowerCase().includes(q),
        );
    }, [countrySearch]);

    const validatePhone = (trimmed: string, country: CountryConfig): string | null => {
        if (!trimmed) return 'Ingresa tu número de celular';
        if (country.code === 'BO') {
            if (!['6', '7', '5'].includes(trimmed.charAt(0))) {
                return 'En Bolivia los celulares inician con 6 o 7 (o 5)';
            }
            return trimmed.length < 8 ? `Faltan ${8 - trimmed.length} dígitos (deben ser 8)` : null;
        }
        if (country.validPrefixes?.length && !country.validPrefixes.includes(trimmed.charAt(0))) {
            return `En ${country.name} suele iniciar con ${country.validPrefixes.join(', ')}`;
        }
        if (trimmed.length < country.length) {
            return `Faltan ${country.length - trimmed.length} dígitos`;
        }
        return null;
    };

    const handlePhoneChange = (val: string) => {
        const trimmed = val.replace(/\D/g, '').slice(0, selectedCountry.length);
        setPhoneRaw(trimmed);
        setPhoneError(validatePhone(trimmed, selectedCountry));
        setData('celular', trimmed ? `${selectedCountry.dial} ${trimmed}` : '');
    };

    const handleSelectCountry = (country: CountryConfig) => {
        setSelectedCountry(country);
        setData('pais', country.name);
        setIsCountryDropdownOpen(false);
        setCountrySearch('');
        if (phoneRaw) {
            const trimmed = phoneRaw.slice(0, country.length);
            setPhoneRaw(trimmed);
            setPhoneError(validatePhone(trimmed, country));
            setData('celular', `${country.dial} ${trimmed}`);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const currentError = validatePhone(phoneRaw, selectedCountry);
        if (currentError) {
            setPhoneError(currentError);
            return;
        }

        post(route('pedidos.store', { empresa: empresa.slug }), {
            onSuccess: () => {
                if (empresa.celular) {
                    const cleanPhone = empresa.celular.replace(/\D/g, '');
                    const itemsText = cart
                        .map((item) => {
                            const variantDetails = [
                                item.selectedTalla ? `Talla: ${item.selectedTalla}` : null,
                                item.selectedColor ? `Color: ${item.selectedColor.nombre}` : null,
                            ]
                                .filter(Boolean)
                                .join(', ');
                            return `• ${item.cantidad}x ${item.nombre} ${variantDetails ? `(${variantDetails})` : ''} - Bs. ${(item.precio * item.cantidad).toFixed(2)}`;
                        })
                        .join('%0A');

                    const whatsappUrl = `https://wa.me/${cleanPhone}?text=Hola%20*${encodeURIComponent(empresa.nombre_empresa)}*!%20Acabo%20de%20realizar%20un%20pedido%20en%20su%20cat%C3%A1logo:%0A%0A*Cliente:*%20${encodeURIComponent(data.cliente)}%0A*Tel%C3%A9fono:*%20${encodeURIComponent(data.celular)}%0A*Ciudad:*%20${encodeURIComponent(data.departamento)}%0A%0A*Productos:*%0A${itemsText}%0A%0A*Total:*%20Bs.%20${cartTotal.toFixed(2)}`;
                    window.open(whatsappUrl, '_blank');
                }

                reset();
                setPhoneRaw('');
                setPhoneError(null);
                onOrderSuccess();
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[460px] rounded-2xl">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold">Datos para tu Pedido</DialogTitle>
                        <DialogDescription className="text-xs">
                            Completa tus datos de entrega para enviar tu orden al comercio.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-3 py-2">
                        {((errors as Record<string, string>).tienda || errors.items) && (
                            <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
                                {(errors as Record<string, string>).tienda || errors.items}
                            </div>
                        )}
                        <div className="grid gap-1.5">
                            <Label htmlFor="cliente" className="text-xs font-semibold flex items-center justify-between">
                                <span>Tu Nombre Completo *</span>
                                <span className="text-[10px] text-muted-foreground font-normal">
                                    En MAYÚSCULAS
                                </span>
                            </Label>
                            <Input
                                id="cliente"
                                value={data.cliente}
                                onChange={(e) => setData('cliente', e.target.value.toUpperCase())}
                                placeholder="EJ: RONALD MIRANDA FLORES"
                                required
                                className="h-10 text-xs rounded-xl uppercase font-semibold tracking-wide"
                            />
                            {errors.cliente && <p className="text-[11px] text-destructive">{errors.cliente}</p>}
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="celular" className="text-xs font-semibold flex items-center justify-between">
                                <span>Número de Celular / WhatsApp *</span>
                                <span className="text-[10px] font-mono font-medium text-muted-foreground">
                                    {phoneRaw.length}/{selectedCountry.length} dígitos
                                </span>
                            </Label>

                            <div className="flex gap-2 relative">
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                                        className="h-10 px-3 rounded-xl border border-input bg-card hover:bg-muted flex items-center gap-1.5 text-xs font-semibold shrink-0"
                                    >
                                        <span className="text-base leading-none">{selectedCountry.flag}</span>
                                        <span className="font-mono text-muted-foreground">{selectedCountry.dial}</span>
                                        <ChevronRight
                                            className={`h-3 w-3 text-muted-foreground transition-transform ${
                                                isCountryDropdownOpen ? 'rotate-90' : ''
                                            }`}
                                        />
                                    </button>

                                    {isCountryDropdownOpen && (
                                        <div className="absolute left-0 bottom-full mb-1 z-50 w-72 max-h-64 rounded-xl border border-border bg-popover shadow-xl flex flex-col overflow-hidden">
                                            <div className="p-2 border-b bg-muted/30">
                                                <div className="relative">
                                                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                                                    <input
                                                        type="text"
                                                        value={countrySearch}
                                                        onChange={(e) => setCountrySearch(e.target.value)}
                                                        placeholder="Buscar país o código..."
                                                        className="w-full pl-8 pr-2 py-1.5 text-xs rounded-lg bg-background border border-border focus:outline-none"
                                                        autoFocus
                                                    />
                                                </div>
                                            </div>
                                            <div className="overflow-y-auto max-h-52 divide-y divide-border/40">
                                                {filteredCountries.map((c) => (
                                                    <button
                                                        key={c.code}
                                                        type="button"
                                                        onClick={() => handleSelectCountry(c)}
                                                        className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-accent ${
                                                            selectedCountry.code === c.code ? 'bg-muted font-bold' : ''
                                                        }`}
                                                    >
                                                        <span className="flex items-center gap-2">
                                                            <span>{c.flag}</span>
                                                            <span>{c.name}</span>
                                                        </span>
                                                        <span className="font-mono text-[11px] text-muted-foreground">
                                                            {c.dial}
                                                        </span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <Input
                                    id="celular"
                                    type="tel"
                                    inputMode="numeric"
                                    value={phoneRaw}
                                    onChange={(e) => handlePhoneChange(e.target.value)}
                                    placeholder={selectedCountry.code === 'BO' ? 'Ej: 71234567' : 'Número de celular'}
                                    maxLength={selectedCountry.length}
                                    required
                                    className={`h-10 text-xs rounded-xl font-mono tracking-wider font-semibold ${
                                        phoneError ? 'border-destructive' : ''
                                    }`}
                                />
                            </div>

                            {phoneError ? (
                                <p className="text-[11px] text-destructive mt-0.5">{phoneError}</p>
                            ) : phoneRaw.length === selectedCountry.length ? (
                                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center gap-1">
                                    <CheckCircle2 className="h-3 w-3" />
                                    Número válido ({selectedCountry.name})
                                </p>
                            ) : null}
                            {errors.celular && <p className="text-[11px] text-destructive">{errors.celular}</p>}
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="departamento" className="text-xs font-semibold">
                                Ciudad / Departamento *
                            </Label>
                            <select
                                id="departamento"
                                value={data.departamento}
                                onChange={(e) => setData('departamento', e.target.value)}
                                className="h-10 px-3 text-xs rounded-xl border border-input bg-background font-medium"
                                required
                            >
                                {DEPARTAMENTOS_BOLIVIA.map((dep) => (
                                    <option key={dep} value={dep}>
                                        {dep}
                                    </option>
                                ))}
                                <option value="Otro">Otro / Fuera de Bolivia</option>
                            </select>
                        </div>

                        <div className="rounded-xl bg-muted/50 p-3.5 flex items-center justify-between mt-2">
                            <div>
                                <span className="text-xs font-medium text-muted-foreground block">
                                    Total a Cancelar
                                </span>
                                <span className="text-base font-black text-foreground">
                                    Bs. {cartTotal.toFixed(2)}
                                </span>
                            </div>
                            <span className="text-[11px] text-muted-foreground font-medium">
                                Pago contra entrega / QR
                            </span>
                        </div>
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                            className="text-xs rounded-full"
                        >
                            Volver
                        </Button>
                        <Button
                            type="submit"
                            disabled={
                                processing ||
                                !data.cliente.trim() ||
                                !phoneRaw ||
                                phoneRaw.length < selectedCountry.length ||
                                !!phoneError
                            }
                            className="font-bold text-xs rounded-full text-white gap-2"
                            style={{ backgroundColor: accentHex }}
                        >
                            <CheckCircle2 className="h-4 w-4" />
                            {processing ? 'Enviando...' : 'Confirmar Pedido'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
