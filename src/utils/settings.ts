// path: src/utils/settings.ts
import { prisma } from "../db.js";

const SETTINGS_ID = "singleton";

export async function getSandboxMode(): Promise<boolean> {
  const settings = await prisma.appSettings.findUnique({ where: { id: SETTINGS_ID } });
  return settings?.sandboxMode ?? false;
}

export async function setSandboxMode(sandboxMode: boolean): Promise<boolean> {
  const settings = await prisma.appSettings.upsert({
    where: { id: SETTINGS_ID },
    create: { id: SETTINGS_ID, sandboxMode },
    update: { sandboxMode }
  });
  return settings.sandboxMode;
}
