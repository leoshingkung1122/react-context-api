import { useContext } from "react";
import { UserDataContext } from "../contexts/UserDataContext.jsx";

function AppHeader() {
  const userData = useContext(UserDataContext);
  console.log("AppHeader rendered, userData:", userData);
  
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {userData?.username || 'Unknown'}</h2>
    </div>
  );
}

export default AppHeader;
