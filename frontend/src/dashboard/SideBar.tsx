import type{ Role } from "../types/auth.types";

interface Props {
  role: Role;
}

export default function Sidebar({ role }: Props) {
  return (
    <div
      style={{
        width: "220px",
        background: "#1e1e2f",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>RBAC</h2>
      <p style={{ fontSize: "14px", opacity: 0.8 }}>{role}</p>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {role === "ADMIN" && (
          <>
            <li>➤ Create User</li>
            <li>➤ Manage Users</li>
          </>
        )}

        {role === "MANAGER" && (
          <>
            <li>➤ View Reports</li>
            <li>➤ Team Tasks</li>
          </>
        )}

        {role === "USER" && (
          <>
            <li>➤ My Profile</li>
            <li>➤ My Tasks</li>
          </>
        )}
      </ul>
    </div>
  );
}
