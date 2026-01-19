import { useLogOutContract } from '@presentation/contracts/auth/LogoutContract';
import { Button } from 'antd';
function LogOutButton() {
  const { signOut, loading } = useLogOutContract();
  return (
    <>
      <Button disabled={loading} color="default" variant="solid" onClick={signOut}>
        {loading ? 'loading...' : 'Sign Out'}
      </Button>
    </>
  );
}

export default LogOutButton;
