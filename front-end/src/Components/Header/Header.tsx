import React, { useState } from "react";
import { useAuthActions, useUserInfo } from "../../store/auth.store";
import Logo from "../../Components/Logo/logo";
import { ArrowDropDown } from "@mui/icons-material";

const HeaderMain: React.FC = () => {
  const userInfo = useUserInfo();
  const { logout } = useAuthActions();
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  return (
    <div className="h-12 flex justify-between border-b border-gray-100 ">
      <p className="ml-10 mt-2 font-semibold text-gray-900">
      </p>
      <div className="flex justify-end items-end gap-4 ml-auto z-10">
        <div
          className="relative ml-1 mr-8 w-[130px] h-[40px] bg-[var(--primary)] flex items-center justify-center rounded-md px-1 group"
          onMouseEnter={() => setDropdownVisible(true)}
          onMouseLeave={() => setDropdownVisible(false)}
        >
          {/* <span className="text-black font-semibold text-sm">{userInfo.name || 'User'}</span> */}
          <ArrowDropDown
            className="ml-2 text-[var(--background)] transition-transform duration-300 group-hover:rotate-180"
          />
          {dropdownVisible && (
            <div className="absolute top-[52px] right-0 bg-[var(--primary)] rounded-md shadow-lg min-w-[130px] z-[9999]">
              <div
                className="px-4 py-2 hover:bg-[var(--background)] hover:text-[var(--primary)] cursor-pointer"
                onClick={handleLogout}
              >
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1 mr-8"></div>
    </div>
  );
};

export default HeaderMain;
