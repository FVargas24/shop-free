import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { type User } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LogOut, Settings } from 'lucide-react';

interface UserMenuContentProps {
    user: User;
}

export function UserMenuContent({ user }: UserMenuContentProps) {
    const { tenant, auth } = usePage().props as any;
    const slug = tenant?.slug || auth?.user?.empresa?.slug || '';
    const cleanup = useMobileNavigation();

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {slug && (
                <>
                    <DropdownMenuGroup>
                        <DropdownMenuItem asChild>
                            <Link
                                className="flex items-center w-full cursor-pointer"
                                href={route('profile.edit', { empresa: slug })}
                                prefetch
                                onClick={cleanup}
                            >
                                <Settings className="mr-2 h-4 w-4" />
                                Configuración
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                </>
            )}
            <DropdownMenuItem asChild>
                <Link
                    className="flex items-center w-full cursor-pointer"
                    method="post"
                    href={route('logout', { empresa: slug })}
                    as="button"
                    onClick={cleanup}
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Cerrar Sesión
                </Link>
            </DropdownMenuItem>
        </>
    );
}
