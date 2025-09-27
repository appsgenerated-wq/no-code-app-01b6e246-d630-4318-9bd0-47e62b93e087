import React, { useEffect, useState, useCallback } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [myRestaurant, setMyRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newItem, setNewItem] = useState({ title: '', description: '', price: '0.00', category: 'Main' });

  const loadRestaurants = useCallback(async () => {
    try {
      const response = await manifest.from('Restaurant').find({ include: ['owner'] });
      setRestaurants(response.data);
    } catch (error) {
      console.error("Failed to load restaurants:", error);
    }
  }, [manifest]);

  const loadMyRestaurantData = useCallback(async () => {
    if (user.role === 'owner') {
      try {
        const response = await manifest.from('Restaurant').find({ 
          filter: { ownerId: user.id },
          limit: 1 
        });
        if (response.data.length > 0) {
          const foundRestaurant = response.data[0];
          setMyRestaurant(foundRestaurant);
          const menuResponse = await manifest.from('MenuItem').find({ 
            filter: { restaurantId: foundRestaurant.id },
            sort: { createdAt: 'desc' }
          });
          setMenuItems(menuResponse.data);
        }
      } catch (error) {
        console.error("Failed to load owner's restaurant data:", error);
      }
    }
  }, [manifest, user.id, user.role]);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      loadRestaurants(),
      loadMyRestaurantData(),
    ]).finally(() => setIsLoading(false));
  }, [loadRestaurants, loadMyRestaurantData]);

  const handleCreateItem = async (e) => {
    e.preventDefault();
    if (!myRestaurant) return;
    try {
      const createdItem = await manifest.from('MenuItem').create({ 
        ...newItem, 
        price: parseFloat(newItem.price),
        restaurantId: myRestaurant.id 
      });
      setMenuItems([createdItem, ...menuItems]);
      setNewItem({ title: '', description: '', price: '0.00', category: 'Main' });
    } catch (error) {
      console.error("Failed to create menu item:", error);
      alert('Error creating item. Check console for details.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">FoodApp Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Welcome, {user.name} ({user.role})</span>
            <a 
              href={`${config.BACKEND_URL}/admin`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
            >
              Admin
            </a>
            <button 
              onClick={onLogout}
              className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <p className="text-center text-gray-500">Loading dashboard...</p>
        ) : (
          <div className="space-y-8">
            {user.role === 'owner' && myRestaurant && (
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Manage Your Restaurant: {myRestaurant.title}</h2>
                <form onSubmit={handleCreateItem} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input type="text" placeholder="e.g., Supreme Pizza" value={newItem.title} onChange={(e) => setNewItem({...newItem, title: e.target.value})} className="mt-1 w-full p-2 border rounded-md shadow-sm" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Price</label>
                    <input type="number" placeholder="12.99" value={newItem.price} onChange={(e) => setNewItem({...newItem, price: e.target.value})} className="mt-1 w-full p-2 border rounded-md shadow-sm" step="0.01" min="0" required />
                  </div>
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 h-10">Add Menu Item</button>
                </form>
                <h3 className="text-lg font-semibold mt-6 mb-4 text-gray-800">Your Menu</h3>
                {menuItems.length > 0 ? (
                  <ul className="space-y-2">{menuItems.map(item => <li key={item.id} className="p-3 bg-gray-50 rounded-md flex justify-between"><span>{item.title}</span><span className="font-mono text-green-700">${item.price.toFixed(2)}</span></li>)}</ul>
                ) : <p className="text-gray-500">No menu items yet. Add one above!</p>}
              </div>
            )}

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">All Restaurants</h2>
              {restaurants.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {restaurants.map(resto => (
                    <div key={resto.id} className="border rounded-lg overflow-hidden">
                      {resto.coverImage && <img src={resto.coverImage.thumbnail} alt={resto.title} className="w-full h-40 object-cover"/>}
                      <div className="p-4">
                        <h3 className="font-bold text-lg">{resto.title}</h3>
                        <p className="text-sm text-gray-600">{resto.cuisine}</p>
                        <p className="text-xs text-gray-500 mt-2">Owner: {resto.owner?.name || 'N/A'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : <p className="text-gray-500">No restaurants found.</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
