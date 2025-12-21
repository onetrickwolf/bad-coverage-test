import { OrderProcessor, Order, OrderItem } from './orderProcessor';

describe('OrderProcessor', () => {
  let processor: OrderProcessor;
  let mockDate: Date;

  beforeEach(() => {
    processor = new OrderProcessor();
    mockDate = new Date('2024-01-01T00:00:00.000Z');
    jest.useFakeTimers();
    jest.setSystemTime(mockDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('createOrder', () => {
    const validItems: OrderItem[] = [
      { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 2 },
      { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 1 }
    ];

    it('should create an order with valid data', () => {
      const order = processor.createOrder('CUST123', validItems);

      expect(order).toBeDefined();
      expect(order.id).toMatch(/^ORD-\d+-[a-z0-9]{6}$/);
      expect(order.customerId).toBe('CUST123');
      expect(order.items).toEqual(validItems);
      expect(order.status).toBe('pending');
      expect(order.createdAt).toEqual(mockDate);
      expect(order.updatedAt).toEqual(mockDate);
      expect(order.shippingCost).toBe(5.99);
      expect(order.discount).toBeUndefined();
    });

    it('should create an order with custom shipping cost', () => {
      const order = processor.createOrder('CUST123', validItems, 10.0);

      expect(order.shippingCost).toBe(10.0);
    });

    it('should create an order with zero shipping cost', () => {
      const order = processor.createOrder('CUST123', validItems, 0);

      expect(order.shippingCost).toBe(0);
    });

    it('should throw error when customerId is empty', () => {
      expect(() => processor.createOrder('', validItems)).toThrow('Customer ID is required');
    });

    it('should throw error when items array is empty', () => {
      expect(() => processor.createOrder('CUST123', [])).toThrow('Order must have at least one item');
    });

    it('should throw error when items is null', () => {
      expect(() => processor.createOrder('CUST123', null as any)).toThrow('Order must have at least one item');
    });

    it('should throw error when item quantity is zero', () => {
      const invalidItems = [{ productId: 'P1', name: 'Product 1', price: 10.0, quantity: 0 }];

      expect(() => processor.createOrder('CUST123', invalidItems)).toThrow('Item quantity must be positive');
    });

    it('should throw error when item quantity is negative', () => {
      const invalidItems = [{ productId: 'P1', name: 'Product 1', price: 10.0, quantity: -1 }];

      expect(() => processor.createOrder('CUST123', invalidItems)).toThrow('Item quantity must be positive');
    });

    it('should throw error when item price is negative', () => {
      const invalidItems = [{ productId: 'P1', name: 'Product 1', price: -10.0, quantity: 1 }];

      expect(() => processor.createOrder('CUST123', invalidItems)).toThrow('Item price cannot be negative');
    });

    it('should allow item price to be zero', () => {
      const freeItems = [{ productId: 'P1', name: 'Free Product', price: 0, quantity: 1 }];
      const order = processor.createOrder('CUST123', freeItems);

      expect(order.items[0].price).toBe(0);
    });

    it('should store the order for later retrieval', () => {
      const order = processor.createOrder('CUST123', validItems);
      const retrieved = processor.getOrder(order.id);

      expect(retrieved).toEqual(order);
    });

    it('should create multiple orders with unique IDs', () => {
      const order1 = processor.createOrder('CUST123', validItems);
      const order2 = processor.createOrder('CUST123', validItems);

      expect(order1.id).not.toBe(order2.id);
    });
  });

  describe('calculateSubtotal', () => {
    it('should calculate subtotal correctly for single item', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 2 }
      ]);

      const subtotal = processor.calculateSubtotal(order);

      expect(subtotal).toBe(20.0);
    });

    it('should calculate subtotal correctly for multiple items', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 2 },
        { productId: 'P2', name: 'Product 2', price: 15.0, quantity: 3 }
      ]);

      const subtotal = processor.calculateSubtotal(order);

      expect(subtotal).toBe(65.0);
    });

    it('should return zero for order with free items', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Free Product', price: 0, quantity: 5 }
      ]);

      const subtotal = processor.calculateSubtotal(order);

      expect(subtotal).toBe(0);
    });

    it('should handle decimal prices correctly', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 9.99, quantity: 3 }
      ]);

      const subtotal = processor.calculateSubtotal(order);

      expect(subtotal).toBeCloseTo(29.97, 2);
    });
  });

  describe('calculateTax', () => {
    it('should calculate tax at 10% of subtotal', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const tax = processor.calculateTax(order);

      expect(tax).toBe(10.0);
    });

    it('should return zero tax for zero subtotal', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Free Product', price: 0, quantity: 1 }
      ]);

      const tax = processor.calculateTax(order);

      expect(tax).toBe(0);
    });

    it('should calculate tax correctly for decimal subtotal', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 9.99, quantity: 1 }
      ]);

      const tax = processor.calculateTax(order);

      expect(tax).toBeCloseTo(0.999, 3);
    });
  });

  describe('calculateTotal', () => {
    it('should calculate total with subtotal, tax, and shipping', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ], 10.0);

      const total = processor.calculateTotal(order);

      expect(total).toBe(120.0); // 100 + 10 (tax) + 10 (shipping)
    });

    it('should calculate total with discount applied', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ], 10.0);
      processor.applyDiscount(order.id, 15.0);

      const total = processor.calculateTotal(order);

      expect(total).toBe(105.0); // 100 + 10 (tax) + 10 (shipping) - 15 (discount)
    });

    it('should calculate total without discount when not applied', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 50.0, quantity: 2 }
      ], 5.0);

      const total = processor.calculateTotal(order);

      expect(total).toBe(115.0); // 100 + 10 (tax) + 5 (shipping)
    });

    it('should handle zero shipping cost', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ], 0);

      const total = processor.calculateTotal(order);

      expect(total).toBe(110.0); // 100 + 10 (tax) + 0 (shipping)
    });

    it('should calculate total correctly for complex order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 25.50, quantity: 2 },
        { productId: 'P2', name: 'Product 2', price: 13.75, quantity: 3 }
      ], 7.99);
      processor.applyDiscount(order.id, 10.0);

      const subtotal = 25.50 * 2 + 13.75 * 3; // 92.25
      const tax = subtotal * 0.1; // 9.225
      const expectedTotal = subtotal + tax + 7.99 - 10.0; // 99.465

      const total = processor.calculateTotal(order);

      expect(total).toBeCloseTo(expectedTotal, 2);
    });
  });

  describe('applyDiscount', () => {
    it('should apply discount to pending order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const updatedOrder = processor.applyDiscount(order.id, 10.0);

      expect(updatedOrder.discount).toBe(10.0);
      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThanOrEqual(order.createdAt.getTime());
    });

    it('should throw error when order not found', () => {
      expect(() => processor.applyDiscount('INVALID_ID', 10.0)).toThrow('Order not found');
    });

    it('should throw error when order is not pending', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');

      expect(() => processor.applyDiscount(order.id, 10.0)).toThrow('Can only apply discount to pending orders');
    });

    it('should throw error when discount is negative', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      expect(() => processor.applyDiscount(order.id, -10.0)).toThrow('Discount cannot be negative');
    });

    it('should throw error when discount exceeds subtotal', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      expect(() => processor.applyDiscount(order.id, 150.0)).toThrow('Discount cannot exceed subtotal');
    });

    it('should allow discount equal to subtotal', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const updatedOrder = processor.applyDiscount(order.id, 100.0);

      expect(updatedOrder.discount).toBe(100.0);
    });

    it('should allow zero discount', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const updatedOrder = processor.applyDiscount(order.id, 0);

      expect(updatedOrder.discount).toBe(0);
    });
  });

  describe('updateStatus', () => {
    it('should update status from pending to processing', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const updatedOrder = processor.updateStatus(order.id, 'processing');

      expect(updatedOrder.status).toBe('processing');
    });

    it('should update status from pending to cancelled', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const updatedOrder = processor.updateStatus(order.id, 'cancelled');

      expect(updatedOrder.status).toBe('cancelled');
    });

    it('should update status from processing to shipped', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');

      const updatedOrder = processor.updateStatus(order.id, 'shipped');

      expect(updatedOrder.status).toBe('shipped');
    });

    it('should update status from shipped to delivered', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');

      const updatedOrder = processor.updateStatus(order.id, 'delivered');

      expect(updatedOrder.status).toBe('delivered');
    });

    it('should throw error when order not found', () => {
      expect(() => processor.updateStatus('INVALID_ID', 'processing')).toThrow('Order not found');
    });

    it('should throw error for invalid status transition', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      expect(() => processor.updateStatus(order.id, 'shipped')).toThrow('Invalid status transition from pending to shipped');
    });

    it('should not allow status change from delivered', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');
      processor.updateStatus(order.id, 'delivered');

      expect(() => processor.updateStatus(order.id, 'cancelled')).toThrow('Invalid status transition from delivered to cancelled');
    });

    it('should not allow status change from cancelled', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'cancelled');

      expect(() => processor.updateStatus(order.id, 'processing')).toThrow('Invalid status transition from cancelled to processing');
    });

    it('should update the updatedAt timestamp', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const originalUpdatedAt = order.updatedAt;

      jest.advanceTimersByTime(1000);
      const updatedOrder = processor.updateStatus(order.id, 'processing');

      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
    });
  });

  describe('getOrder', () => {
    it('should return order by id', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const retrieved = processor.getOrder(order.id);

      expect(retrieved).toEqual(order);
    });

    it('should return undefined for non-existent order', () => {
      const retrieved = processor.getOrder('NON_EXISTENT');

      expect(retrieved).toBeUndefined();
    });
  });

  describe('getOrdersByCustomer', () => {
    it('should return all orders for a customer', () => {
      const order1 = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const order2 = processor.createOrder('CUST123', [
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ]);
      processor.createOrder('CUST456', [
        { productId: 'P3', name: 'Product 3', price: 75.0, quantity: 1 }
      ]);

      const orders = processor.getOrdersByCustomer('CUST123');

      expect(orders).toHaveLength(2);
      expect(orders).toContainEqual(order1);
      expect(orders).toContainEqual(order2);
    });

    it('should return empty array for customer with no orders', () => {
      const orders = processor.getOrdersByCustomer('CUST999');

      expect(orders).toEqual([]);
    });

    it('should return empty array when no orders exist', () => {
      const orders = processor.getOrdersByCustomer('CUST123');

      expect(orders).toEqual([]);
    });
  });

  describe('getOrdersByStatus', () => {
    it('should return all orders with given status', () => {
      const order1 = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const order2 = processor.createOrder('CUST456', [
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ]);
      const order3 = processor.createOrder('CUST789', [
        { productId: 'P3', name: 'Product 3', price: 75.0, quantity: 1 }
      ]);
      processor.updateStatus(order3.id, 'processing');

      const pendingOrders = processor.getOrdersByStatus('pending');

      expect(pendingOrders).toHaveLength(2);
      expect(pendingOrders).toContainEqual(order1);
      expect(pendingOrders).toContainEqual(order2);
    });

    it('should return empty array for status with no orders', () => {
      processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const shippedOrders = processor.getOrdersByStatus('shipped');

      expect(shippedOrders).toEqual([]);
    });

    it('should return orders in different statuses', () => {
      const order1 = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order1.id, 'processing');

      const order2 = processor.createOrder('CUST456', [
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ]);
      processor.updateStatus(order2.id, 'processing');
      processor.updateStatus(order2.id, 'shipped');

      expect(processor.getOrdersByStatus('processing')).toHaveLength(1);
      expect(processor.getOrdersByStatus('shipped')).toHaveLength(1);
      expect(processor.getOrdersByStatus('pending')).toHaveLength(0);
    });
  });

  describe('cancelOrder', () => {
    it('should cancel a pending order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      const cancelledOrder = processor.cancelOrder(order.id);

      expect(cancelledOrder.status).toBe('cancelled');
    });

    it('should cancel a processing order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');

      const cancelledOrder = processor.cancelOrder(order.id);

      expect(cancelledOrder.status).toBe('cancelled');
    });

    it('should throw error when order not found', () => {
      expect(() => processor.cancelOrder('INVALID_ID')).toThrow('Order not found');
    });

    it('should throw error when trying to cancel shipped order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');

      expect(() => processor.cancelOrder(order.id)).toThrow('Invalid status transition from shipped to cancelled');
    });
  });

  describe('addItemToOrder', () => {
    it('should add new item to order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const newItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 };

      const updatedOrder = processor.addItemToOrder(order.id, newItem);

      expect(updatedOrder.items).toHaveLength(2);
      expect(updatedOrder.items).toContainEqual(newItem);
    });

    it('should increase quantity when adding existing item', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const additionalItem: OrderItem = { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 2 };

      const updatedOrder = processor.addItemToOrder(order.id, additionalItem);

      expect(updatedOrder.items).toHaveLength(1);
      expect(updatedOrder.items[0].quantity).toBe(3);
    });

    it('should throw error when order not found', () => {
      const item: OrderItem = { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 };

      expect(() => processor.addItemToOrder('INVALID_ID', item)).toThrow('Order not found');
    });

    it('should throw error when order is not pending', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');
      const newItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 };

      expect(() => processor.addItemToOrder(order.id, newItem)).toThrow('Can only add items to pending orders');
    });

    it('should throw error when item quantity is zero', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const invalidItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 0 };

      expect(() => processor.addItemToOrder(order.id, invalidItem)).toThrow('Item quantity must be positive');
    });

    it('should throw error when item quantity is negative', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const invalidItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 50.0, quantity: -1 };

      expect(() => processor.addItemToOrder(order.id, invalidItem)).toThrow('Item quantity must be positive');
    });

    it('should update the updatedAt timestamp', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      const originalUpdatedAt = order.updatedAt;
      const newItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 };

      jest.advanceTimersByTime(1000);
      const updatedOrder = processor.addItemToOrder(order.id, newItem);

      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
    });
  });

  describe('removeItemFromOrder', () => {
    it('should remove item from order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 },
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ]);

      const updatedOrder = processor.removeItemFromOrder(order.id, 'P1');

      expect(updatedOrder.items).toHaveLength(1);
      expect(updatedOrder.items[0].productId).toBe('P2');
    });

    it('should throw error when order not found', () => {
      expect(() => processor.removeItemFromOrder('INVALID_ID', 'P1')).toThrow('Order not found');
    });

    it('should throw error when order is not pending', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 },
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ]);
      processor.updateStatus(order.id, 'processing');

      expect(() => processor.removeItemFromOrder(order.id, 'P1')).toThrow('Can only remove items from pending orders');
    });

    it('should throw error when item not found in order', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      expect(() => processor.removeItemFromOrder(order.id, 'P999')).toThrow('Item not found in order');
    });

    it('should delete order when removing last item', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);

      expect(() => processor.removeItemFromOrder(order.id, 'P1')).toThrow('Order deleted as it has no items');
      expect(processor.getOrder(order.id)).toBeUndefined();
    });

    it('should update the updatedAt timestamp', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 },
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ]);
      const originalUpdatedAt = order.updatedAt;

      jest.advanceTimersByTime(1000);
      const updatedOrder = processor.removeItemFromOrder(order.id, 'P1');

      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
    });
  });

  describe('getOrderSummary', () => {
    it('should return formatted order summary', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 },
        { productId: 'P2', name: 'Product 2', price: 50.0, quantity: 2 }
      ], 10.0);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain(`Order: ${order.id}`);
      expect(summary).toContain('Customer: CUST123');
      expect(summary).toContain('Status: pending');
      expect(summary).toContain('Items: 2');
      expect(summary).toContain('Subtotal: $200.00');
      expect(summary).toContain('Tax: $20.00');
      expect(summary).toContain('Shipping: $10.00');
      expect(summary).toContain('Discount: $0.00');
      expect(summary).toContain('Total: $230.00');
    });

    it('should show discount in summary when applied', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.applyDiscount(order.id, 15.0);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Discount: $15.00');
      expect(summary).toContain('Total: $100.99');
    });

    it('should throw error when order not found', () => {
      expect(() => processor.getOrderSummary('INVALID_ID')).toThrow('Order not found');
    });

    it('should format decimals correctly', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 9.99, quantity: 3 }
      ], 5.99);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Subtotal: $29.97');
      expect(summary).toContain('Tax: $3.00');
      expect(summary).toContain('Shipping: $5.99');
      expect(summary).toContain('Total: $38.96');
    });

    it('should show order with different statuses', () => {
      const order = processor.createOrder('CUST123', [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ]);
      processor.updateStatus(order.id, 'processing');

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Status: processing');
    });
  });
});
