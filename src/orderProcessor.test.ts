import { OrderProcessor, Order, OrderItem } from './orderProcessor';

describe('OrderProcessor', () => {
  let processor: OrderProcessor;

  beforeEach(() => {
    processor = new OrderProcessor();
    // Mock Date.now() for consistent order ID generation
    jest.spyOn(Date, 'now').mockReturnValue(1234567890000);
    jest.spyOn(Math, 'random').mockReturnValue(0.123456789);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('createOrder', () => {
    const validItems: OrderItem[] = [
      { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 2 },
      { productId: 'prod-2', name: 'Product 2', price: 20.0, quantity: 1 },
    ];

    it('should create an order with valid inputs', () => {
      const order = processor.createOrder('customer-1', validItems);

      expect(order).toBeDefined();
      expect(order.id).toMatch(/^ORD-\d+-[a-z0-9]+$/);
      expect(order.customerId).toBe('customer-1');
      expect(order.items).toEqual(validItems);
      expect(order.status).toBe('pending');
      expect(order.createdAt).toBeInstanceOf(Date);
      expect(order.updatedAt).toBeInstanceOf(Date);
      expect(order.shippingCost).toBe(5.99); // default value
    });

    it('should create an order with custom shipping cost', () => {
      const order = processor.createOrder('customer-1', validItems, 10.0);

      expect(order.shippingCost).toBe(10.0);
    });

    it('should create an order with zero shipping cost', () => {
      const order = processor.createOrder('customer-1', validItems, 0);

      expect(order.shippingCost).toBe(0);
    });

    it('should throw error when customer ID is empty', () => {
      expect(() => {
        processor.createOrder('', validItems);
      }).toThrow('Customer ID is required');
    });

    it('should throw error when customer ID is null', () => {
      expect(() => {
        processor.createOrder(null as any, validItems);
      }).toThrow('Customer ID is required');
    });

    it('should throw error when items array is empty', () => {
      expect(() => {
        processor.createOrder('customer-1', []);
      }).toThrow('Order must have at least one item');
    });

    it('should throw error when items is null', () => {
      expect(() => {
        processor.createOrder('customer-1', null as any);
      }).toThrow('Order must have at least one item');
    });

    it('should throw error when item quantity is zero', () => {
      const invalidItems: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 0 },
      ];

      expect(() => {
        processor.createOrder('customer-1', invalidItems);
      }).toThrow('Item quantity must be positive');
    });

    it('should throw error when item quantity is negative', () => {
      const invalidItems: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: -1 },
      ];

      expect(() => {
        processor.createOrder('customer-1', invalidItems);
      }).toThrow('Item quantity must be positive');
    });

    it('should throw error when item price is negative', () => {
      const invalidItems: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: -5.0, quantity: 1 },
      ];

      expect(() => {
        processor.createOrder('customer-1', invalidItems);
      }).toThrow('Item price cannot be negative');
    });

    it('should allow item price to be zero', () => {
      const itemsWithZeroPrice: OrderItem[] = [
        { productId: 'prod-1', name: 'Free Product', price: 0, quantity: 1 },
      ];

      const order = processor.createOrder('customer-1', itemsWithZeroPrice);
      expect(order).toBeDefined();
      expect(order.items[0].price).toBe(0);
    });

    it('should generate unique order IDs for multiple orders', () => {
      jest.restoreAllMocks();

      const order1 = processor.createOrder('customer-1', validItems);
      const order2 = processor.createOrder('customer-2', validItems);

      expect(order1.id).not.toBe(order2.id);
    });
  });

  describe('calculateSubtotal', () => {
    it('should calculate subtotal correctly for single item', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 2 },
      ];
      const order = processor.createOrder('customer-1', items);

      const subtotal = processor.calculateSubtotal(order);
      expect(subtotal).toBe(20.0);
    });

    it('should calculate subtotal correctly for multiple items', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 2 },
        { productId: 'prod-2', name: 'Product 2', price: 15.5, quantity: 3 },
      ];
      const order = processor.createOrder('customer-1', items);

      const subtotal = processor.calculateSubtotal(order);
      expect(subtotal).toBe(66.5);
    });

    it('should return zero for empty items array', () => {
      const order = processor.createOrder('customer-1', [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ]);
      order.items = [];

      const subtotal = processor.calculateSubtotal(order);
      expect(subtotal).toBe(0);
    });

    it('should handle decimal quantities correctly', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 2.5 },
      ];
      const order = processor.createOrder('customer-1', items);

      const subtotal = processor.calculateSubtotal(order);
      expect(subtotal).toBe(25.0);
    });
  });

  describe('calculateTax', () => {
    it('should calculate tax at 10% rate', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);

      const tax = processor.calculateTax(order);
      expect(tax).toBe(10.0);
    });

    it('should calculate tax correctly for multiple items', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 50.0, quantity: 2 },
        { productId: 'prod-2', name: 'Product 2', price: 25.0, quantity: 2 },
      ];
      const order = processor.createOrder('customer-1', items);

      const tax = processor.calculateTax(order);
      expect(tax).toBe(15.0); // (100 + 50) * 0.1
    });

    it('should return zero tax when subtotal is zero', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Free Product', price: 0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);

      const tax = processor.calculateTax(order);
      expect(tax).toBe(0);
    });
  });

  describe('calculateTotal', () => {
    it('should calculate total with subtotal, tax, and shipping', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items, 10.0);

      const total = processor.calculateTotal(order);
      expect(total).toBe(120.0); // 100 + 10 (tax) + 10 (shipping)
    });

    it('should calculate total with discount', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items, 10.0);
      processor.applyDiscount(order.id, 20.0);

      const total = processor.calculateTotal(order);
      expect(total).toBe(100.0); // 100 + 10 (tax) + 10 (shipping) - 20 (discount)
    });

    it('should calculate total without discount when not applied', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items, 10.0);

      const total = processor.calculateTotal(order);
      expect(total).toBe(120.0);
    });

    it('should handle zero shipping cost', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items, 0);

      const total = processor.calculateTotal(order);
      expect(total).toBe(110.0); // 100 + 10 (tax) + 0 (shipping)
    });
  });

  describe('applyDiscount', () => {
    let orderId: string;

    beforeEach(() => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);
      orderId = order.id;
    });

    it('should apply discount to pending order', () => {
      const order = processor.applyDiscount(orderId, 10.0);

      expect(order.discount).toBe(10.0);
      expect(order.updatedAt).toBeInstanceOf(Date);
    });

    it('should throw error when order not found', () => {
      expect(() => {
        processor.applyDiscount('non-existent-id', 10.0);
      }).toThrow('Order not found');
    });

    it('should throw error when order is not pending', () => {
      processor.updateStatus(orderId, 'processing');

      expect(() => {
        processor.applyDiscount(orderId, 10.0);
      }).toThrow('Can only apply discount to pending orders');
    });

    it('should throw error when discount is negative', () => {
      expect(() => {
        processor.applyDiscount(orderId, -10.0);
      }).toThrow('Discount cannot be negative');
    });

    it('should throw error when discount exceeds subtotal', () => {
      expect(() => {
        processor.applyDiscount(orderId, 150.0);
      }).toThrow('Discount cannot exceed subtotal');
    });

    it('should allow discount equal to subtotal', () => {
      const order = processor.applyDiscount(orderId, 100.0);
      expect(order.discount).toBe(100.0);
    });

    it('should allow zero discount', () => {
      const order = processor.applyDiscount(orderId, 0);
      expect(order.discount).toBe(0);
    });
  });

  describe('updateStatus', () => {
    let orderId: string;

    beforeEach(() => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);
      orderId = order.id;
    });

    it('should update status from pending to processing', () => {
      const order = processor.updateStatus(orderId, 'processing');

      expect(order.status).toBe('processing');
      expect(order.updatedAt).toBeInstanceOf(Date);
    });

    it('should update status from pending to cancelled', () => {
      const order = processor.updateStatus(orderId, 'cancelled');

      expect(order.status).toBe('cancelled');
    });

    it('should update status from processing to shipped', () => {
      processor.updateStatus(orderId, 'processing');
      const order = processor.updateStatus(orderId, 'shipped');

      expect(order.status).toBe('shipped');
    });

    it('should update status from processing to cancelled', () => {
      processor.updateStatus(orderId, 'processing');
      const order = processor.updateStatus(orderId, 'cancelled');

      expect(order.status).toBe('cancelled');
    });

    it('should update status from shipped to delivered', () => {
      processor.updateStatus(orderId, 'processing');
      processor.updateStatus(orderId, 'shipped');
      const order = processor.updateStatus(orderId, 'delivered');

      expect(order.status).toBe('delivered');
    });

    it('should throw error when order not found', () => {
      expect(() => {
        processor.updateStatus('non-existent-id', 'processing');
      }).toThrow('Order not found');
    });

    it('should throw error for invalid transition from pending to shipped', () => {
      expect(() => {
        processor.updateStatus(orderId, 'shipped');
      }).toThrow('Invalid status transition from pending to shipped');
    });

    it('should throw error for invalid transition from pending to delivered', () => {
      expect(() => {
        processor.updateStatus(orderId, 'delivered');
      }).toThrow('Invalid status transition from pending to delivered');
    });

    it('should throw error for invalid transition from processing to delivered', () => {
      processor.updateStatus(orderId, 'processing');

      expect(() => {
        processor.updateStatus(orderId, 'delivered');
      }).toThrow('Invalid status transition from processing to delivered');
    });

    it('should throw error when trying to change status of delivered order', () => {
      processor.updateStatus(orderId, 'processing');
      processor.updateStatus(orderId, 'shipped');
      processor.updateStatus(orderId, 'delivered');

      expect(() => {
        processor.updateStatus(orderId, 'cancelled');
      }).toThrow('Invalid status transition from delivered to cancelled');
    });

    it('should throw error when trying to change status of cancelled order', () => {
      processor.updateStatus(orderId, 'cancelled');

      expect(() => {
        processor.updateStatus(orderId, 'processing');
      }).toThrow('Invalid status transition from cancelled to processing');
    });
  });

  describe('getOrder', () => {
    it('should return order when it exists', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      const createdOrder = processor.createOrder('customer-1', items);

      const order = processor.getOrder(createdOrder.id);

      expect(order).toBeDefined();
      expect(order?.id).toBe(createdOrder.id);
    });

    it('should return undefined when order does not exist', () => {
      const order = processor.getOrder('non-existent-id');

      expect(order).toBeUndefined();
    });
  });

  describe('getOrdersByCustomer', () => {
    it('should return all orders for a customer', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];

      processor.createOrder('customer-1', items);
      processor.createOrder('customer-1', items);
      processor.createOrder('customer-2', items);

      const orders = processor.getOrdersByCustomer('customer-1');

      expect(orders).toHaveLength(2);
      expect(orders.every(order => order.customerId === 'customer-1')).toBe(true);
    });

    it('should return empty array when customer has no orders', () => {
      const orders = processor.getOrdersByCustomer('customer-1');

      expect(orders).toHaveLength(0);
    });

    it('should return empty array for non-existent customer', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      processor.createOrder('customer-1', items);

      const orders = processor.getOrdersByCustomer('customer-999');

      expect(orders).toHaveLength(0);
    });
  });

  describe('getOrdersByStatus', () => {
    it('should return all orders with specific status', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];

      const order1 = processor.createOrder('customer-1', items);
      const order2 = processor.createOrder('customer-2', items);
      processor.updateStatus(order1.id, 'processing');

      const pendingOrders = processor.getOrdersByStatus('pending');
      const processingOrders = processor.getOrdersByStatus('processing');

      expect(pendingOrders).toHaveLength(1);
      expect(pendingOrders[0].id).toBe(order2.id);
      expect(processingOrders).toHaveLength(1);
      expect(processingOrders[0].id).toBe(order1.id);
    });

    it('should return empty array when no orders have the status', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      processor.createOrder('customer-1', items);

      const orders = processor.getOrdersByStatus('shipped');

      expect(orders).toHaveLength(0);
    });

    it('should return empty array when no orders exist', () => {
      const orders = processor.getOrdersByStatus('pending');

      expect(orders).toHaveLength(0);
    });
  });

  describe('cancelOrder', () => {
    it('should cancel a pending order', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);

      const cancelledOrder = processor.cancelOrder(order.id);

      expect(cancelledOrder.status).toBe('cancelled');
    });

    it('should cancel a processing order', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);
      processor.updateStatus(order.id, 'processing');

      const cancelledOrder = processor.cancelOrder(order.id);

      expect(cancelledOrder.status).toBe('cancelled');
    });

    it('should throw error when order not found', () => {
      expect(() => {
        processor.cancelOrder('non-existent-id');
      }).toThrow('Order not found');
    });

    it('should throw error when trying to cancel shipped order', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');

      expect(() => {
        processor.cancelOrder(order.id);
      }).toThrow('Invalid status transition from shipped to cancelled');
    });
  });

  describe('addItemToOrder', () => {
    let orderId: string;

    beforeEach(() => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);
      orderId = order.id;
    });

    it('should add new item to order', () => {
      const newItem: OrderItem = {
        productId: 'prod-2',
        name: 'Product 2',
        price: 20.0,
        quantity: 1,
      };

      const order = processor.addItemToOrder(orderId, newItem);

      expect(order.items).toHaveLength(2);
      expect(order.items[1]).toEqual(newItem);
      expect(order.updatedAt).toBeInstanceOf(Date);
    });

    it('should increase quantity when adding existing item', () => {
      const existingItem: OrderItem = {
        productId: 'prod-1',
        name: 'Product 1',
        price: 10.0,
        quantity: 2,
      };

      const order = processor.addItemToOrder(orderId, existingItem);

      expect(order.items).toHaveLength(1);
      expect(order.items[0].quantity).toBe(3);
    });

    it('should throw error when order not found', () => {
      const newItem: OrderItem = {
        productId: 'prod-2',
        name: 'Product 2',
        price: 20.0,
        quantity: 1,
      };

      expect(() => {
        processor.addItemToOrder('non-existent-id', newItem);
      }).toThrow('Order not found');
    });

    it('should throw error when order is not pending', () => {
      processor.updateStatus(orderId, 'processing');
      const newItem: OrderItem = {
        productId: 'prod-2',
        name: 'Product 2',
        price: 20.0,
        quantity: 1,
      };

      expect(() => {
        processor.addItemToOrder(orderId, newItem);
      }).toThrow('Can only add items to pending orders');
    });

    it('should throw error when item quantity is zero', () => {
      const newItem: OrderItem = {
        productId: 'prod-2',
        name: 'Product 2',
        price: 20.0,
        quantity: 0,
      };

      expect(() => {
        processor.addItemToOrder(orderId, newItem);
      }).toThrow('Item quantity must be positive');
    });

    it('should throw error when item quantity is negative', () => {
      const newItem: OrderItem = {
        productId: 'prod-2',
        name: 'Product 2',
        price: 20.0,
        quantity: -1,
      };

      expect(() => {
        processor.addItemToOrder(orderId, newItem);
      }).toThrow('Item quantity must be positive');
    });
  });

  describe('removeItemFromOrder', () => {
    let orderId: string;

    beforeEach(() => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
        { productId: 'prod-2', name: 'Product 2', price: 20.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);
      orderId = order.id;
    });

    it('should remove item from order', () => {
      const order = processor.removeItemFromOrder(orderId, 'prod-1');

      expect(order.items).toHaveLength(1);
      expect(order.items[0].productId).toBe('prod-2');
      expect(order.updatedAt).toBeInstanceOf(Date);
    });

    it('should throw error when order not found', () => {
      expect(() => {
        processor.removeItemFromOrder('non-existent-id', 'prod-1');
      }).toThrow('Order not found');
    });

    it('should throw error when order is not pending', () => {
      processor.updateStatus(orderId, 'processing');

      expect(() => {
        processor.removeItemFromOrder(orderId, 'prod-1');
      }).toThrow('Can only remove items from pending orders');
    });

    it('should throw error when item not found in order', () => {
      expect(() => {
        processor.removeItemFromOrder(orderId, 'non-existent-product');
      }).toThrow('Item not found in order');
    });

    it('should delete order and throw error when removing last item', () => {
      processor.removeItemFromOrder(orderId, 'prod-1');

      expect(() => {
        processor.removeItemFromOrder(orderId, 'prod-2');
      }).toThrow('Order deleted as it has no items');

      expect(processor.getOrder(orderId)).toBeUndefined();
    });
  });

  describe('getOrderSummary', () => {
    it('should return formatted order summary', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
        { productId: 'prod-2', name: 'Product 2', price: 50.0, quantity: 2 },
      ];
      const order = processor.createOrder('customer-1', items, 10.0);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain(`Order: ${order.id}`);
      expect(summary).toContain('Customer: customer-1');
      expect(summary).toContain('Status: pending');
      expect(summary).toContain('Items: 2');
      expect(summary).toContain('Subtotal: $200.00');
      expect(summary).toContain('Tax: $20.00');
      expect(summary).toContain('Shipping: $10.00');
      expect(summary).toContain('Discount: $0.00');
      expect(summary).toContain('Total: $230.00');
    });

    it('should include discount in summary when applied', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 100.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items, 10.0);
      processor.applyDiscount(order.id, 15.0);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Discount: $15.00');
      expect(summary).toContain('Total: $105.00');
    });

    it('should throw error when order not found', () => {
      expect(() => {
        processor.getOrderSummary('non-existent-id');
      }).toThrow('Order not found');
    });

    it('should format decimal values correctly', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.99, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items, 5.99);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Subtotal: $10.99');
      expect(summary).toContain('Tax: $1.10');
      expect(summary).toContain('Shipping: $5.99');
      expect(summary).toContain('Total: $18.08');
    });
  });

  describe('Integration scenarios', () => {
    it('should handle complete order lifecycle', () => {
      // Create order
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 50.0, quantity: 2 },
      ];
      const order = processor.createOrder('customer-1', items, 10.0);
      expect(order.status).toBe('pending');

      // Add item
      const newItem: OrderItem = {
        productId: 'prod-2',
        name: 'Product 2',
        price: 30.0,
        quantity: 1,
      };
      processor.addItemToOrder(order.id, newItem);
      expect(processor.getOrder(order.id)?.items).toHaveLength(2);

      // Apply discount
      processor.applyDiscount(order.id, 20.0);
      expect(processor.getOrder(order.id)?.discount).toBe(20.0);

      // Process order
      processor.updateStatus(order.id, 'processing');
      expect(processor.getOrder(order.id)?.status).toBe('processing');

      // Ship order
      processor.updateStatus(order.id, 'shipped');
      expect(processor.getOrder(order.id)?.status).toBe('shipped');

      // Deliver order
      processor.updateStatus(order.id, 'delivered');
      expect(processor.getOrder(order.id)?.status).toBe('delivered');
    });

    it('should handle multiple customers with multiple orders', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 10.0, quantity: 1 },
      ];

      // Create orders for multiple customers
      processor.createOrder('customer-1', items);
      processor.createOrder('customer-1', items);
      processor.createOrder('customer-2', items);
      processor.createOrder('customer-2', items);
      processor.createOrder('customer-2', items);

      const customer1Orders = processor.getOrdersByCustomer('customer-1');
      const customer2Orders = processor.getOrdersByCustomer('customer-2');

      expect(customer1Orders).toHaveLength(2);
      expect(customer2Orders).toHaveLength(3);
    });

    it('should handle order modification and cancellation', () => {
      const items: OrderItem[] = [
        { productId: 'prod-1', name: 'Product 1', price: 50.0, quantity: 1 },
        { productId: 'prod-2', name: 'Product 2', price: 30.0, quantity: 1 },
      ];
      const order = processor.createOrder('customer-1', items);

      // Remove an item
      processor.removeItemFromOrder(order.id, 'prod-2');
      expect(processor.getOrder(order.id)?.items).toHaveLength(1);

      // Add a different item
      const newItem: OrderItem = {
        productId: 'prod-3',
        name: 'Product 3',
        price: 40.0,
        quantity: 1,
      };
      processor.addItemToOrder(order.id, newItem);
      expect(processor.getOrder(order.id)?.items).toHaveLength(2);

      // Cancel the order
      processor.cancelOrder(order.id);
      expect(processor.getOrder(order.id)?.status).toBe('cancelled');
    });
  });
});
