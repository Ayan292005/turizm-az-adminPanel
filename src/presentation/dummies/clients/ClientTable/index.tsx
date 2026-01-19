import { useGetClientsContract } from '@presentation/contracts/clients/GetClientsContract';
import usePagination from '@presentation/shared/hooks/usePagination';
import type { TableProps } from 'antd';
import { Table } from 'antd';
import { memo } from 'react';

export type TableDataType = {
  key: string;
};
function ClientsTable() {
  const { clients, error, loading } = useGetClientsContract();
  const { currentPage, setPage } = usePagination({
    totalPages: clients?.totalPages || 0,
    loop: true,
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!clients?.data?.length) return <div>No clients found</div>;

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
      title: 'Phone',
      dataIndex: 'phone', // Теперь соответствует данным
      key: 'phone',
      align: 'center',
      render: text => <p>{text}</p>,
    },
  ];

  const data: TableDataType[] = clients.data.map(client => ({
    key: client.id,
    name: client.fullName,
    email: client.email,
    phone: client.phone,
  }));

  return (
    <Table
      columns={columns}
      dataSource={data}
      bordered
      scroll={{ x: true }}
      pagination={{
        current: currentPage,
        onChange: setPage,
        pageSize: clients.currentLimit,
        total: clients.totalItems,
      }}
      style={{ margin: '10px 0' }}
    />
  );
}

export default memo(ClientsTable);
