import { useDeleteDirectionContract } from '@presentation/contracts/directions/DeleteDirectionContract';
import { useGetDirectionsContract } from '@presentation/contracts/directions/GetDirectionsContract';
import type { TableProps } from 'antd';
import { Button, Image, Popconfirm, Space, Table } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

export type TableDataType = {
  key: string;
};
function DirectionsTable() {
  const { directions, error, loading } = useGetDirectionsContract();
  const { deleteDirection } = useDeleteDirectionContract();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!directions?.length) return <div>No directions found</div>;

  const columns: TableProps<TableDataType>['columns'] = [
    {
      title: 'Direction Name',
      dataIndex: 'name', // Теперь соответствует данным
      key: 'name',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      align: 'center',
      render: url => (
        <Image src={url} alt="Direction" style={{ width: 50, height: 50, objectFit: 'cover' }} />
      ),
    },
    {
      title: 'Action',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Space size="middle">
          <NavLink to={`/directions/${record.key}/update`}>
            <Button color="cyan" variant="outlined">
              Update
            </Button>
          </NavLink>
          <Popconfirm
            title="Delete Direction"
            description="Are you sure to delete this direction?"
            onConfirm={() => deleteDirection(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const data: TableDataType[] = directions.map(direction => ({
    key: direction.id,
    name: direction.name, // Добавляем поле name
    image: direction.image, // Добавляем поле image
  }));

  return (
    <Table
      size="small"
      columns={columns}
      dataSource={data}
      bordered
      scroll={{ x: true }}
      pagination={false}
      style={{ margin: '10px 0' }} // ← Основной пропс для ширины
    />
  );
}

export default memo(DirectionsTable);
