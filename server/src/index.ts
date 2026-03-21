import "dotenv/config";
import express from "express";
import cors from "cors";
import { requireAuth, type AuthenticatedRequest } from "./middleware/auth";
import { prisma } from "./services/prisma";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()).filter(Boolean) || true,
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/me", requireAuth, async (req: AuthenticatedRequest, res) => {
  const uid = req.auth?.uid;
  const email = req.auth?.email?.toLowerCase().trim();

  if (!uid || !email) {
    return res.status(400).json({ error: "Token missing uid/email" });
  }

  // Upsert user by firebaseUid
  const user = await prisma.user.upsert({
    where: { firebaseUid: uid },
    update: { email },
    create: { firebaseUid: uid, email },
    include: { roles: { include: { role: true } } },
  });

  // Ensure base roles exist (in case seed not run)
  const baseRoles = ["admin", "student", "mentor", "club_manager", "moderator", "staff"] as const;
  await prisma.role.createMany({
    data: baseRoles.map((name) => ({ name })),
    skipDuplicates: true,
  });

  // Auto-assign admin if email matches env
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  if (adminEmail && email === adminEmail) {
    const adminRole = await prisma.role.findUnique({ where: { name: "admin" } });
    if (adminRole) {
      await prisma.userRole.upsert({
        where: { userId_roleId: { userId: user.id, roleId: adminRole.id } },
        update: {},
        create: { userId: user.id, roleId: adminRole.id },
      });
    }
  }

  const refreshed = await prisma.user.findUnique({
    where: { id: user.id },
    include: { roles: { include: { role: true } } },
  });

  const roles = (refreshed?.roles || []).map((r) => r.role.name);

  return res.json({
    id: user.id,
    email,
    roles,
  });
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
