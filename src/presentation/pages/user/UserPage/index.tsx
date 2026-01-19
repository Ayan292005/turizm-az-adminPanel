import UserSection from '@presentation/sections/user/UsersSection';
import { Button } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

import styles from './userPage.module.css';

function UsersPage() {
  return (
    <div className={styles.userPage}>
      <NavLink to="/users/add">
        <Button color="default" variant="solid">
          Create
        </Button>
      </NavLink>
      <UserSection></UserSection>
    </div>
  );
}

export default memo(UsersPage);
