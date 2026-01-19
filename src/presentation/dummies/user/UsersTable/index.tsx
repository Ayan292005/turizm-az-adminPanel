import { useDeleteUserContract } from '@presentation/contracts/user/DeleteUserContract';
import { useGetUsersContract } from '@presentation/contracts/user/GetUsersContract';
import usePagination from '@presentation/shared/hooks/usePagination';
import type { TableProps } from 'antd';
import { Button, Popconfirm, Space, Table, Tag } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

export type TableDataType = {
  key: string;
};
function UsersTable() {
  const { users, error, loading } = useGetUsersContract();
  const { deleteUser } = useDeleteUserContract();
  const { currentPage, setPage } = usePagination({
    totalPages: users?.totalPages || 0,
    loop: true,
  });
  console.log(currentPage);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!users?.data?.length) return <div>No users found</div>;

  const columns: TableProps<TableDataType>['columns'] = [
    {
      title: 'User Name',
      dataIndex: 'name', // Теперь соответствует данным
      key: 'fullname',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Email',
      dataIndex: 'email', // Теперь соответствует данным
      key: 'email',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Directions',
      dataIndex: 'directions', // Теперь соответствует данным
      key: 'directions',
      align: 'center',
      render: directions => (
        <Space wrap>
          {Array.isArray(directions) &&
            directions.map(direction => (
              <Tag key={direction.id} color="blue">
                {direction.name}
              </Tag>
            ))}
        </Space>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Space size="middle">
          <NavLink to={`/users/${record.key}/update`}>
            <Button color="cyan" variant="outlined">
              Update
            </Button>
          </NavLink>
          <NavLink to={`/users/${record.key}/updatePassword`}>
            <Button color="primary" variant="outlined">
              Update Password
            </Button>
          </NavLink>
          <Popconfirm
            title="Delete User"
            description="Are you sure to delete this User?"
            onConfirm={() => deleteUser(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const data: TableDataType[] = users.data.map(user => ({
    key: user.id,
    name: user.fullName,
    email: user.email,
    directions: user.directions,
  }));

  return (
    <Table
      columns={columns}
      dataSource={data}
      bordered
      scroll={{ x: true }}
      pagination={{
        current: +currentPage,
        onChange: setPage,
        pageSize: users.currentLimit,
        total: users.totalItems,
      }}
      style={{ margin: '10px 0' }}
    />
  );
}

export default memo(UsersTable);
