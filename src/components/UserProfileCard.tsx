import React from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}

function UserProfileCard({user, showEmail, showRole, onEdit, children}:UserProfileCardProps) {

  return (
    <div className="flex justify-center pb-5">
      <div className="flex flex-col items-center border rounded-xl w-fit p-5">
        <div className="flex gap-5 pb-5">
          <img src={user.avatarUrl} alt={`${user.name} Avatar`} style={{width : "75px"}} />
          <div>
            <h1>{user.name}</h1>
            <p>{showEmail ? user.email : null}</p>
            <p>{showRole ? user.role : null}</p>
          </div>
        </div>
        {onEdit && (
          <button className="border rounded-xl p-1 w-50 bg-[skyblue] font-semibold" onClick={() => onEdit(user.name)}>
            Edit Profile
          </button>
        )}
        <div className="pt-1">
          {children}
        </div>
      </div>
    </div>
  );
}


export default UserProfileCard;