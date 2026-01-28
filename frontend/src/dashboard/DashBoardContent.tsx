import type { Role } from "../types/auth.types";
export default function DashboardContent({ role }: { role: Role }) {
  if (role === "ADMIN") {
    return (
      <div>
        <h2>Admin Panel</h2>
        <p>You can create and manage users.</p>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <Card title="Total Users" value="25" />
          <Card title="Managers" value="5" />
        </div>
      </div>
    );
  }

  if (role === "MANAGER") {
    return (
      <div>
        <h2>Manager Panel</h2>
        <p>You can view reports and manage tasks.</p>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <Card title="Pending Tasks" value="8" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2>User Panel</h2>
      <p>Welcome! Here is your activity.</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Card title="My Tasks" value="3" />
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        minWidth: "150px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}
