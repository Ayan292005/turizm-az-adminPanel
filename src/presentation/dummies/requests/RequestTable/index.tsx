
import { useGetRequestsContract } from '@presentation/contracts/requests/GetRequestsContract';
import usePagination from '@presentation/shared/hooks/usePagination';
import type { TableProps } from 'antd';
import { Table } from 'antd';
import { memo } from 'react';


export type TableDataType = {
  key: string;
};
function RequestTable() {
  const { requests, error, loading } = useGetRequestsContract();
  const { currentPage, setPage } = usePagination({
    totalPages: requests?.totalPages || 0,
    loop: true,
  });

  console.log(requests?.data);
  

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!requests?.data?.length) return <div>No requests found</div>;

  const columns: TableProps<TableDataType>['columns'] = [
    {
      title: 'Agent Full Name',
      dataIndex: 'agentName', // Теперь соответствует данным
      key: 'AgentFullName',
      align: 'center',
      render: text => <p>{text}</p>,
    },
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

  const data: TableDataType[] = requests.data.map(request => ({
    key: request.id,
    agentName: request.agent?.fullName,
    tourName:request.tour.tourName,
    clientName:request.client.fullName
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
        pageSize: requests.currentLimit,
        total: requests.totalItems,
      }}
      style={{ margin: '10px 0' }}
    />
  );
}

export default memo(RequestTable);
