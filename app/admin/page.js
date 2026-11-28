import TrialList from "../../components/admin/TrialList";

export const metadata = {
  title: "Admin — Trial signups",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return <TrialList />;
}
