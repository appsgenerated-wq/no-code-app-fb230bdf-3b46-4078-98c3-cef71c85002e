import React, { useState, useEffect, useCallback } from 'react';
import config from '../constants';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [myRestaurant, setMyRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);

  const fetchAllRestaurants = useCallback(async () => {
    const results = await manifest.from('Restaurant').find({ include: ['owner'] });
    setRestaurants(results.data);
  }, [manifest]);

  const fetchMyRestaurant = useCallback(async () => {
    if (user.role === 'owner') {
      const results = await manifest.from('Restaurant').find({ filter: { ownerId: user.id }, include: ['owner'] });
      if (results.data.length > 0) {
        setMyRestaurant(results.data[0]);
      }
    }
  }, [manifest, user]);

  const fetchMenuItems = useCallback(async (restaurantId) => {
    const results = await manifest.from('MenuItem').find({ filter: { restaurantId } });
    setMenuItems(results.data);
  }, [manifest]);

  useEffect(() => {
    if (user.role === 'customer') {
      fetchAllRestaurants();
    } else if (user.role === 'owner') {
      fetchMyRestaurant();
    }
  }, [user, fetchAllRestaurants, fetchMyRestaurant]);

  useEffect(() => {
    if (myRestaurant) {
      fetchMenuItems(myRestaurant.id);
    }
  }, [myRestaurant, fetchMenuItems]);
  
  const handleCreateRestaurant = async (event) => {
      event.preventDefault();
      const formData = new FormData(event.target);
      const data = Object.fromEntries(formData.entries());
      await manifest.from('Restaurant').create(data);
      fetchMyRestaurant();
  };

  const handleCreateMenuItem = async (event) => {
      event.preventDefault();
      const formData = new FormData(event.target);
      const data = Object.fromEntries(formData.entries());
      data.price = parseFloat(data.price);
      data.restaurantId = myRestaurant.id;
      await manifest.from('MenuItem').create(data);
      fetchMenuItems(myRestaurant.id);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}! ({user.role})</h1>
          <div>
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="mr-4 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Admin Panel</a>
            <button onClick={onLogout} className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700">Logout</button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {user.role === 'customer' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Restaurants</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map(restaurant => (
                <div key={restaurant.id} className="bg-white overflow-hidden shadow rounded-lg">
                   <img className="h-48 w-full object-cover" src={restaurant.photo ? `${config.BACKEND_URL}${restaurant.photo.large.url}` : 'https://via.placeholder.com/400x200'} alt={restaurant.name} />
                  <div className="p-5">
                    <h3 className="text-lg font-medium text-gray-900">{restaurant.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">{restaurant.address}</p>
                    <p className="mt-2 text-sm text-gray-600">{restaurant.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {user.role === 'owner' && (
          <div>
            {myRestaurant ? (
              <div>
                <h2 className="text-xl font-semibold mb-4">My Restaurant: {myRestaurant.name}</h2>
                <div className="bg-white p-6 rounded-lg shadow mb-8">
                    <h3 className="text-lg font-semibold mb-4">Menu Items</h3>
                    {menuItems.map(item => <p key={item.id}>{item.name} - ${item.price}</p>)}
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-4">Add New Menu Item</h3>
                     <form onSubmit={handleCreateMenuItem} className="space-y-4">
                        <input name="name" type="text" placeholder="Item Name" className="w-full p-2 border rounded" required />
                        <textarea name="description" placeholder="Description" className="w-full p-2 border rounded" />
                        <input name="price" type="number" step="0.01" placeholder="Price" className="w-full p-2 border rounded" required />
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Add Item</button>
                    </form>
                </div>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Create Your Restaurant</h2>
                 <form onSubmit={handleCreateRestaurant} className="space-y-4">
                    <input name="name" type="text" placeholder="Restaurant Name" className="w-full p-2 border rounded" required />
                    <textarea name="description" placeholder="Description" className="w-full p-2 border rounded" />
                    <input name="address" type="text" placeholder="Address" className="w-full p-2 border rounded" required />
                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Create Restaurant</button>
                </form>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
