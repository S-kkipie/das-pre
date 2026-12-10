"use client";

import { Menu } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { AppNav } from "@/frontend/components/app/nav";
import { Button } from "@/frontend/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/frontend/components/ui/dialog";
import { cn } from "@/frontend/lib/utils";

type Modo = "completo" | "riel" | "cajon";

/**
 * El espacio útil lo da el ancho del <body>, no el de la ventana: el chat de IA lo reduce con
 * un margen al abrirse. Por eso el menú se adapta a ese ancho y no a un breakpoint de pantalla.
 */
function useModo(): Modo | null {
    const [modo, setModo] = useState<Modo | null>(null);
    useEffect(() => {
        const calcular = () => {
            const w = document.body.clientWidth;
            setModo(w >= 1180 ? "completo" : w >= 760 ? "riel" : "cajon");
        };
        calcular();
        const ro = new ResizeObserver(calcular);
        ro.observe(document.body);
        return () => ro.disconnect();
    }, []);
    return modo;
}

export function AppShell({
    header,
    children,
}: {
    header: ReactNode;
    children: ReactNode;
}) {
    const modo = useModo();
    const [abierto, setAbierto] = useState(false);
    // Antes de montar no se conoce el ancho: el CSS decide (cajón en móvil, riel desde md).
    const m = modo ?? "riel";
    const marca = (
        <div className="min-w-0">
            <div className="font-display text-lg leading-tight">
                Hotel Luxor
            </div>
            <div className="truncate text-muted-foreground text-xs">
                Sistema de Control Interno
            </div>
        </div>
    );

    return (
        <div className="flex min-h-svh">
            {m !== "cajon" && (
                <aside
                    className={cn(
                        "sticky top-0 h-svh shrink-0 flex-col border-r bg-card/80 backdrop-blur",
                        modo === null ? "hidden md:flex" : "flex",
                        m === "completo" ? "w-72" : "w-[72px]",
                    )}
                >
                    <div
                        className={cn(
                            "border-b py-4",
                            m === "completo"
                                ? "px-5"
                                : "flex justify-center px-2",
                        )}
                    >
                        {m === "completo" ? (
                            marca
                        ) : (
                            <span
                                className="font-display text-primary text-xl"
                                role="img"
                                aria-label="Hotel Luxor"
                            >
                                L
                            </span>
                        )}
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <AppNav compact={m === "riel"} />
                    </div>
                </aside>
            )}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background/80 px-4 py-3 backdrop-blur sm:px-6">
                    {(m === "cajon" || modo === null) && (
                        <Dialog open={abierto} onOpenChange={setAbierto}>
                            <DialogTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className={cn(
                                        "-ml-2 shrink-0",
                                        modo === null && "md:hidden",
                                    )}
                                    aria-label="Abrir menú"
                                >
                                    <Menu className="size-5" />
                                </Button>
                            </DialogTrigger>
                            <DialogContent
                                className="top-0 left-0 h-svh w-72 max-w-[85vw] translate-x-0 translate-y-0 content-start gap-0 overflow-y-auto rounded-none rounded-r-2xl p-0 sm:max-w-72"
                                aria-describedby={undefined}
                            >
                                <DialogTitle className="border-b px-5 py-4 text-left">
                                    {marca}
                                </DialogTitle>
                                <DialogDescription className="sr-only">
                                    Menú principal
                                </DialogDescription>
                                <AppNav onNavigate={() => setAbierto(false)} />
                            </DialogContent>
                        </Dialog>
                    )}
                    {m === "cajon" && (
                        <span className="truncate font-display text-lg">
                            Hotel Luxor
                        </span>
                    )}
                    <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
                        {header}
                    </div>
                </header>
                <main className="@container mx-auto w-full max-w-7xl flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24">
                    {children}
                </main>
            </div>
        </div>
    );
}
