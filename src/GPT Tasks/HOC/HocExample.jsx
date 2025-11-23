import React from "react";
import withLogger from "./Logger";
import User from "./User";
import Admin from "./Admin";

const UserWithLogger = withLogger(User);
const AdminWithLogger = withLogger(Admin);

export default function HocExample() {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Higher Order Component Example</h2>
      <UserWithLogger name="Addu" />
      <AdminWithLogger name="BridgeON Admin" />
    </div>
  );
}
