import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { ProfileForms } from "@/components/account/ProfileForms";

export const metadata: Metadata = {
  title: "اطلاعات حساب",
  robots: { index: false, follow: false },
};

export default async function AccountProfilePage() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return null;

  return (
    <ProfileForms
      initial={{
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email ?? "",
        phone: user.phone ?? "",
      }}
    />
  );
}
