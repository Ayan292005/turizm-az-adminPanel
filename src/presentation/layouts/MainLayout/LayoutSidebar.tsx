import useGetMe from '@business/services/user/useGetMe';
import LogOutButton from '@presentation/dummies/auth/LogOutButton';
import { sidebarList } from '@presentation/shared/constants/sidebarList';
import LogoutWidget from '@presentation/widgets/auth/LogoutWidget';
import { Button } from 'antd';
import { List } from 'antd';
import { UserRound } from 'lucide-react';
import { NavLink } from 'react-router-dom';

import styles from './layoutSidebar.module.css';

function LayoutSidebar() {
  const { me } = useGetMe();
  return (
    <div className={styles.cont}>
      <aside className={styles.sidebar}>
        <List className={styles.list}>
          <List.Item className={styles['list-item']}>
            <NavLink to="/" className={styles.navlink}>
              <Button color="default" variant="text">
                <img
                  src="https://www.turizm.az/_next/image?url=%2Fassets%2Fimages%2Fturizmaz.png&w=256&q=75"
                  alt=""
                  style={{ width: '30px', height: '30px' }}
                />
                <span>Turizm.Az</span>
              </Button>
            </NavLink>
          </List.Item>

          <List.Item className={styles['list-item']}>
            <div className={styles.navlink}>
              <Button color="default" variant="dashed" className={styles.userBtn}>
                <UserRound />
                {me?.fullName}
              </Button>
            </div>
          </List.Item>

          {sidebarList.map(btn => (
            <List.Item key={btn.id} className={styles['list-item']}>
              <NavLink to={btn.link} className={styles.navlink}>
                <Button color="default" variant="text" size="small">
                  {btn.icon} {btn.label}
                </Button>
              </NavLink>
            </List.Item>
          ))}
        </List>
        <LogoutWidget>
          <LogOutButton />
        </LogoutWidget>
      </aside>
    </div>
  );
}

export default LayoutSidebar;
