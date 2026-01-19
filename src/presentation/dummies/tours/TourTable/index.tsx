import { useDeleteTourContract } from '@presentation/contracts/tours/DeleteTourContract';
import { useGetToursContract } from '@presentation/contracts/tours/GetToursContract';
import usePagination from '@presentation/shared/hooks/usePagination';
import type { TableProps } from 'antd';
import { Button, Image, Popconfirm, Space, Table, Tag } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

export type TableDataType = {
  key: string;
};
function ToursTable() {
  const { tours, error, loading } = useGetToursContract();
  const { deleteTour } = useDeleteTourContract();
  const { currentPage, setPage } = usePagination({
    totalPages: tours?.totalPages || 0,
    loop: true,
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!tours?.data?.length) return <div>No tours found</div>;

  const columns: TableProps<TableDataType>['columns'] = [
    {
      title: 'Tour Name',
      dataIndex: 'name', // Теперь соответствует данным
      key: 'tourName',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Country',
      dataIndex: 'country', // Теперь соответствует данным
      key: 'country',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Tour Map',
      dataIndex: 'tourMap', // Теперь соответствует данным
      key: 'tourMap',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Description',
      dataIndex: 'description', // Теперь соответствует данным
      key: 'description',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Price',
      dataIndex: 'price', // Теперь соответствует данным
      key: 'price',
      align: 'center',
      render: text => (
        <p>
          {text}
          <span style={{ fontWeight: '500' }}></span>
        </p>
      ),
    },
    {
      title: 'Included Services',
      dataIndex: 'includedServices', // Теперь соответствует данным
      key: 'includedServices',
      align: 'center',
      render: (includedServices: string[]) => (
        <Space wrap>
          {includedServices.map((service, index) => (
            <Tag color="green" key={index}>
              {service}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      align: 'center',
      render: url => (
        <Image
          src={url}
          alt="Primary Image"
          style={{ width: 50, height: 50, objectFit: 'cover' }}
        />
      ),
    },
    {
      title: 'Tour Images',
      dataIndex: 'tourImages', // Теперь соответствует данным
      key: 'tourImages',
      align: 'center',
      render: (tourImages: string[]) => (
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          {Array.isArray(tourImages) &&
            tourImages.map((tourImage, index) => (
              <Image
                key={index}
                src={tourImage}
                alt={`tour Image ${index + 1}`}
                style={{ width: 50, height: 50, objectFit: 'cover' }}
              />
            ))}
        </div>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Space size="middle">
          <NavLink to={`/tours/${record.key}/update`}>
            <Button color="cyan" variant="outlined">
              Update
            </Button>
          </NavLink>
          <Popconfirm
            title="Delete Tour"
            description="Are you sure to delete this tour?"
            onConfirm={() => deleteTour(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const data: TableDataType[] = tours.data.map(tour => ({
    key: tour.slug,
    name: tour.tourName,
    country: tour.country,
    tourMap: tour.tourMap,
    description: tour.tourDescription,
    price: tour.price,
    includedServices: tour.includedServices,
    image: tour.tourPrimaryImage,
    tourImages: tour.tourImages,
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
        total: tours.totalItems || 0,
      }}
      style={{ margin: '10px 0' }}
    />
  );
}

export default memo(ToursTable);
