import { useDeleteHotelContract } from '@presentation/contracts/hotels/DeleteHotelContract';
import { useGetHotelsContract } from '@presentation/contracts/hotels/GetHotelsContract';
import usePagination from '@presentation/shared/hooks/usePagination';
import type { TableProps } from 'antd';
import { Button, Image, Popconfirm, Space, Table } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

export type TableDataType = {
  key: string;
};
function HotelsTable() {
  const { hotels, error, loading } = useGetHotelsContract();
  const { deleteHotel } = useDeleteHotelContract();
  const { currentPage, setPage } = usePagination({
    totalPages: hotels?.totalPages || 0,
    loop: true,
  });

  

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!hotels?.data?.length) return <div>No hotels found</div>;

  const columns: TableProps<TableDataType>['columns'] = [
    {
      title: 'Hotel Name',
      dataIndex: 'name', // Теперь соответствует данным
      key: 'hotelName',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Stars',
      dataIndex: 'stars', // Теперь соответствует данным
      key: 'stars',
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
      title: 'City',
      dataIndex: 'city', // Теперь соответствует данным
      key: 'city',
      align: 'center',
      render: text => <p>{text}</p>,
    },
    {
      title: 'Address',
      dataIndex: 'address', // Теперь соответствует данным
      key: 'address',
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
      title: 'Hotel Images',
      dataIndex: 'hotelImages', // Теперь соответствует данным
      key: 'hotelImages',
      align: 'center',
      render: (hotelImages: string[]) => (
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          {Array.isArray(hotelImages) &&
            hotelImages.map((hotelImage, index) => (
              <Image
                key={index}
                src={hotelImage}
                alt={`Hotel Image ${index + 1}`}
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
          <NavLink to={`/hotels/${record.key}/update`}>
            <Button color="cyan" variant="outlined">
              Update
            </Button>
          </NavLink>
          <Popconfirm
            title="Delete Hotel"
            description="Are you sure to delete this Hotel?"
            onConfirm={() => deleteHotel(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const data: TableDataType[] = hotels.data.map(hotel => ({
    key: hotel.id,
    name: hotel.hotelName,
    stars: hotel.stars,
    country: hotel.country,
    city: hotel.city,
    address: hotel.address,
    description: hotel.hotelDescription,
    image: hotel.primaryImage,
    hotelImages: hotel.hotelImages,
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
        pageSize: hotels.currentLimit,
        total: hotels.totalItems,
      }}
      style={{ margin: '10px 0' }}
    />
  );
}

export default memo(HotelsTable);
