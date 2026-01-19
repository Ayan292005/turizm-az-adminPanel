

import { useGetMyRequestsContract } from '@presentation/contracts/requests/GetMyRequestContract';
import usePagination from '@presentation/shared/hooks/usePagination';
import type { TableProps } from 'antd';
import { Table } from 'antd';
import { memo } from 'react';


export type TableDataType = {
  key: string;
};
function RequestTable() {
  const { me, error, loading } = useGetMyRequestsContract();
  const { currentPage, setPage } = usePagination({
    totalPages: me?.totalPages || 0,
    loop: true,
  });

  console.log(me?.data);
  

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!me?.data?.length) return <div>No requests found</div>;

  const columns: TableProps<TableDataType>['columns'] = [
    {
      title: 'Tour Name',
      dataIndex: 'tourName', // Теперь соответствует данным
      key: 'TourFullName',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Client Full Name',
      dataIndex: 'clientName', // Теперь соответствует данным
      key: 'ClientFullName',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    
  ];

  const data: TableDataType[] = me.data.map(myreq => ({
    key: myreq.id,
    tourName:myreq.tour.tourName,
    clientName:myreq.client.fullName,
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
        pageSize: me.currentLimit,
        total: me.totalItems,
      }}
      style={{ margin: '10px 0' }}
    />
  );
}

export default memo(RequestTable);
