import React, { memo } from 'react';
import type { User } from '../../shared/types';

interface UserAvatarProps {
  user: User;
  size?: 'sm' | 'md' | 'lg';
}

const UserAvatar: React.FC<UserAvatarProps> = ({ user, size = 'md' }) => (
  <div className={`user-avatar user-avatar--${size}`}>
    <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
  </div>
);

export default memo(UserAvatar);
