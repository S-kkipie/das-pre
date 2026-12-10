import type { PropsWithChildren } from "react";
import { ServerConfig } from "@/config/server-config";
import { AssistantProvider } from "@/core/asistente/client/assistant-provider";
import { AppShell } from "@/frontend/components/app/app-shell";
import { CommandBar } from "@/frontend/components/app/command-bar";
import { UserMenu } from "@/frontend/components/app/user-menu";
import { requireAuth } from "@/server/auth/require-auth";

export default async function AppLayout({ children }: PropsWithChildren) {
    const { user } = await requireAuth();
    return (
        <AssistantProvider
            enabled={ServerConfig.ai.enabled}
            usuario={user.name}
            rol={user.role ?? "administrador"}
        >
            <AppShell
                header={
                    <>
                        <CommandBar />
                        <UserMenu
                            name={user.name}
                            role={user.role ?? "administrador"}
                        />
                    </>
                }
            >
                {children}
            </AppShell>
        </AssistantProvider>
    );
}
