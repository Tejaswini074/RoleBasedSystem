import { useAuth } from "../auth/auth.context";
import DashboardContent from "./DashBoardContent";
import Sidebar from "./SideBar";
export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
  
      <Sidebar role={user.role} />

      <div style={{ flex: 1, padding: "20px", background: "#f5f6fa" }}>
        <h1>Dashboard</h1>
        <p>Role: {user.role}</p>

        <DashboardContent role={user.role} />
      </div>
    </div>
  );
}
