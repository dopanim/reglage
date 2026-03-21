import "dotenv/config";
import { prisma } from "../src/services/prisma";

async function main() {
  const roles = ["admin", "student", "mentor", "club_manager", "moderator", "staff"] as const;

  for (const name of roles) {
    await prisma.role.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  if (adminEmail) {
    // If the admin already logged in once, ensure role assignment exists.
    const existingUser = await prisma.user.findFirst({ where: { email: adminEmail } });
    if (existingUser) {
      const adminRole = await prisma.role.findUnique({ where: { name: "admin" } });
      if (!adminRole) throw new Error("admin role not found");

      await prisma.userRole.upsert({
        where: { userId_roleId: { userId: existingUser.id, roleId: adminRole.id } },
        update: {},
        create: { userId: existingUser.id, roleId: adminRole.id },
      });
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
