import React, { useState } from 'react';
import { View, Text, Modal } from 'react-native';
import Drawer from 'react-modern-drawer';
import { X, Edit, Leaf } from 'lucide-react';
import './index.css';

interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  selectedId?: number;
  includeSku?: boolean;
  showAddToCart?: boolean;
  selectedSku?: string;
  fetchProducts?: () => void;
}

export const ProductDetailsDrawer = ({
  open,
  closeDrawer,
  selectedId,
  includeSku = false,
  showAddToCart = true,
  selectedSku,
  fetchProducts,
}: ProductDetailsDrawerProps) => {
  const [activeTab, setActiveTab] = React.useState('details');

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'images', label: 'Images' },
    { id: 'cfas', label: 'CFAs' },
  ];
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          width: '35%',
          zIndex: 999999,
        }}
      >
        <div className="min-h-screen bg-gray-50">
          <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Header */}
              <div className="flex justify-between items-center p-6 border-b">
                <h1 className="text-2xl font-semibold">Product Details</h1>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Tabs */}
              <div className="border-b">
                <div className="flex space-x-8 px-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-2 relative ${
                        activeTab === tab.id
                          ? 'text-blue-500 font-medium'
                          : 'text-gray-600'
                      }`}
                    >
                      {tab.label}
                      {activeTab === tab.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="w-32 h-32 bg-gray-50 rounded-lg border p-2">
                    <img
                      src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=300"
                      alt="Catch Chat Masala"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <span>SKU: 998181444513</span>
                      <span>•</span>
                      <span className="flex items-center text-green-600 gap-1">
                        <Leaf className="w-4 h-4" />
                        Free Product
                      </span>
                    </div>

                    <h2 className="text-xl font-medium mb-2">
                      Catch Chat Masala Powder Sprinkler, 100g Can
                    </h2>

                    <div className="text-sm text-gray-600 mb-4">
                      <span>Pack Size: 19</span>
                      <span className="mx-2">•</span>
                      <span>Tax Category: GST-18%</span>
                    </div>

                    <div className="text-2xl font-semibold mb-4">₹180.40</div>

                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                        Masala
                      </span>
                      <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">
                        Chaat
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-8">
                  <h3 className="text-lg font-medium mb-3">Description</h3>
                  <p className="text-gray-600">
                    Spice up your salads, snacks and fruits by sprinkling a
                    pinch of Catch Chat Masala Sprinkler. The ingredients of
                    Catch Chat Masala are sourced from the prime spice growing
                    locations in India giving you high-quality spices.
                  </p>
                </div>

                {/* Additional Details */}
                <div className="mt-8 space-y-8">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Pricing & Tax</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">
                          Selling Price
                        </div>
                        <div className="font-medium">₹180.40</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">MRP</div>
                        <div className="font-medium">₹90</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">
                          Tax Category
                        </div>
                        <div className="font-medium">GST-18%</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4">
                      Base Unit & Pack Size
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">
                          Base UoM
                        </div>
                        <div className="font-medium">CAN</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">
                          Pack Size
                        </div>
                        <div className="font-medium">19</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">
                          Box Quantity
                        </div>
                        <div className="font-medium">10</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t p-4">
                <button className="w-full flex items-center justify-center gap-2 text-blue-500 py-3 px-4 rounded-lg border-2 border-blue-500 hover:bg-blue-50 transition-colors">
                  <Edit className="w-5 h-5" />
                  Edit Product Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </Drawer>
    </Modal>
  );
};

export default ProductDetailsDrawer;
