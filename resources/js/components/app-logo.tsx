export default function AppLogo() {
    return (
        <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0">
            <div className="flex aspect-square size-9 group-data-[collapsible=icon]:size-8 shrink-0 items-center justify-center rounded-xl bg-white/10 border border-white/15 p-1.5 shadow-inner">
                <img src="/logo.svg" alt="MiraCode Logo" className="size-full object-contain drop-shadow" />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-black tracking-tight text-white text-base">MiraCode</span>
                <span className="text-[11px] text-sky-400 font-bold tracking-wide">Shop Platform</span>
            </div>
        </div>
    );
}
