import CreateUserFormSection from '@presentation/sections/user/CreateUserFormSection';
import { memo } from 'react';

import styles from './createUserPage.module.css';

function CreateUserPage() {
  return (
    <div className={styles.createUserPage}>
      <CreateUserFormSection></CreateUserFormSection>
    </div>
  );
}

export default memo(CreateUserPage);
