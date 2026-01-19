import LoginForm from '@presentation/dummies/auth/LoginForm';
import LoginWidget from '@presentation/widgets/auth/LoginWidget';
import { memo } from 'react';

import styles from './LoginSection.module.css';

function LoginSection() {
  return (
    <div className={styles.logForm}>
      <LoginWidget>
        <LoginForm />
      </LoginWidget>
    </div>
  );
}

export default memo(LoginSection);
