import { OrderProcessor, Order, OrderItem } from './orderProcessor';

describe('OrderProcessor', () => {
  let processor: OrderProcessor;

  beforeEach(() => {
    processor = new OrderProcessor();
  });

  describe('createOrder', () => {
    const validItems: OrderItem[] = [
      { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 2 },
      { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 1 }
    ];

    test('should create an order with valid inputs', () => {
      const order = processor.createOrder('C1', validItems);
      expect(order.id).toMatch(/^ORD-\d+-[a-z0-9]{6}$/);
      expect(order.customerId).toBe('C1');
      expect(order.items).toEqual(validItems);
      expect(order.status).toBe('pending');
      expect(order.shippingCost).toBe(5.99);
      expect(order.createdAt).toBeInstanceOf(Date);
      expect(order.updatedAt).toBeInstanceOf(Date);
    });

    test('should create an order with custom shipping cost', () => {
      const order = processor.createOrder('C1', validItems, 15.0);
      expect(order.shippingCost).toBe(15.0);
    });

    test('should throw error if customerId is empty', () => {
      expect(() => processor.createOrder('', validItems)).toThrow('Customer ID is required');
    });

    test('should throw error if items array is empty', () => {
      expect(() => processor.createOrder('C1', [])).toThrow('Order must have at least one item');
    });

    test('should throw error if items is null', () => {
      expect(() => processor.createOrder('C1', null as any)).toThrow('Order must have at least one item');
    });

    test('should throw error if item quantity is zero', () => {
      const invalidItems = [{ productId: 'P1', name: 'Product 1', price: 10.0, quantity: 0 }];
      expect(() => processor.createOrder('C1', invalidItems)).toThrow('Item quantity must be positive');
    });

    test('should throw error if item quantity is negative', () => {
      const invalidItems = [{ productId: 'P1', name: 'Product 1', price: 10.0, quantity: -1 }];
      expect(() => processor.createOrder('C1', invalidItems)).toThrow('Item quantity must be positive');
    });

    test('should throw error if item price is negative', () => {
      const invalidItems = [{ productId: 'P1', name: 'Product 1', price: -10.0, quantity: 1 }];
      expect(() => processor.createOrder('C1', invalidItems)).toThrow('Item price cannot be negative');
    });

    test('should allow item price to be zero', () => {
      const items = [{ productId: 'P1', name: 'Product 1', price: 0, quantity: 1 }];
      const order = processor.createOrder('C1', items);
      expect(order.items[0].price).toBe(0);
    });
  });

  describe('calculateSubtotal', () => {
    test('should calculate subtotal correctly', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 2 },
        { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 3 }
      ];
      const order = processor.createOrder('C1', items);
      expect(processor.calculateSubtotal(order)).toBe(80.0);
    });

    test('should return zero for order with zero-price items', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 0, quantity: 5 }
      ];
      const order = processor.createOrder('C1', items);
      expect(processor.calculateSubtotal(order)).toBe(0);
    });
  });

  describe('calculateTax', () => {
    test('should calculate tax as 10% of subtotal', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      expect(processor.calculateTax(order)).toBe(10.0);
    });
  });

  describe('calculateTotal', () => {
    test('should calculate total including subtotal, tax, and shipping', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items, 10.0);
      const total = processor.calculateTotal(order);
      expect(total).toBe(120.0); // 100 + 10 (tax) + 10 (shipping)
    });

    test('should calculate total with discount', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items, 10.0);
      processor.applyDiscount(order.id, 15.0);
      const total = processor.calculateTotal(order);
      expect(total).toBe(105.0); // 100 + 10 (tax) + 10 (shipping) - 15 (discount)
    });
  });

  describe('applyDiscount', () => {
    test('should apply discount to pending order', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const updatedOrder = processor.applyDiscount(order.id, 20.0);
      expect(updatedOrder.discount).toBe(20.0);
      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThanOrEqual(order.updatedAt.getTime());
    });

    test('should throw error if order not found', () => {
      expect(() => processor.applyDiscount('invalid-id', 10.0)).toThrow('Order not found');
    });

    test('should throw error if order is not pending', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      expect(() => processor.applyDiscount(order.id, 10.0)).toThrow('Can only apply discount to pending orders');
    });

    test('should throw error if discount is negative', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      expect(() => processor.applyDiscount(order.id, -10.0)).toThrow('Discount cannot be negative');
    });

    test('should throw error if discount exceeds subtotal', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      expect(() => processor.applyDiscount(order.id, 150.0)).toThrow('Discount cannot exceed subtotal');
    });

    test('should allow discount equal to subtotal', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const updatedOrder = processor.applyDiscount(order.id, 100.0);
      expect(updatedOrder.discount).toBe(100.0);
    });
  });

  describe('updateStatus', () => {
    test('should update status from pending to processing', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const updatedOrder = processor.updateStatus(order.id, 'processing');
      expect(updatedOrder.status).toBe('processing');
    });

    test('should update status from pending to cancelled', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const updatedOrder = processor.updateStatus(order.id, 'cancelled');
      expect(updatedOrder.status).toBe('cancelled');
    });

    test('should update status from processing to shipped', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      const updatedOrder = processor.updateStatus(order.id, 'shipped');
      expect(updatedOrder.status).toBe('shipped');
    });

    test('should update status from processing to cancelled', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      const updatedOrder = processor.updateStatus(order.id, 'cancelled');
      expect(updatedOrder.status).toBe('cancelled');
    });

    test('should update status from shipped to delivered', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');
      const updatedOrder = processor.updateStatus(order.id, 'delivered');
      expect(updatedOrder.status).toBe('delivered');
    });

    test('should throw error for invalid transition from delivered', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');
      processor.updateStatus(order.id, 'delivered');
      expect(() => processor.updateStatus(order.id, 'cancelled')).toThrow('Invalid status transition from delivered to cancelled');
    });

    test('should throw error for invalid transition from cancelled', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'cancelled');
      expect(() => processor.updateStatus(order.id, 'processing')).toThrow('Invalid status transition from cancelled to processing');
    });

    test('should throw error if order not found', () => {
      expect(() => processor.updateStatus('invalid-id', 'processing')).toThrow('Order not found');
    });

    test('should update updatedAt timestamp', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const originalTime = order.updatedAt;
      const updatedOrder = processor.updateStatus(order.id, 'processing');
      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThanOrEqual(originalTime.getTime());
    });
  });

  describe('getOrder', () => {
    test('should return order by id', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const retrieved = processor.getOrder(order.id);
      expect(retrieved).toEqual(order);
    });

    test('should return undefined for non-existent order', () => {
      const retrieved = processor.getOrder('invalid-id');
      expect(retrieved).toBeUndefined();
    });
  });

  describe('getOrdersByCustomer', () => {
    test('should return all orders for a customer', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order1 = processor.createOrder('C1', items);
      const order2 = processor.createOrder('C1', items);
      processor.createOrder('C2', items);

      const customerOrders = processor.getOrdersByCustomer('C1');
      expect(customerOrders).toHaveLength(2);
      expect(customerOrders).toContainEqual(order1);
      expect(customerOrders).toContainEqual(order2);
    });

    test('should return empty array for customer with no orders', () => {
      const customerOrders = processor.getOrdersByCustomer('C1');
      expect(customerOrders).toEqual([]);
    });
  });

  describe('getOrdersByStatus', () => {
    test('should return all orders with given status', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order1 = processor.createOrder('C1', items);
      const order2 = processor.createOrder('C2', items);
      processor.updateStatus(order1.id, 'processing');

      const pendingOrders = processor.getOrdersByStatus('pending');
      expect(pendingOrders).toHaveLength(1);
      expect(pendingOrders[0].id).toBe(order2.id);

      const processingOrders = processor.getOrdersByStatus('processing');
      expect(processingOrders).toHaveLength(1);
      expect(processingOrders[0].id).toBe(order1.id);
    });

    test('should return empty array for status with no orders', () => {
      const orders = processor.getOrdersByStatus('shipped');
      expect(orders).toEqual([]);
    });
  });

  describe('cancelOrder', () => {
    test('should cancel a pending order', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const cancelled = processor.cancelOrder(order.id);
      expect(cancelled.status).toBe('cancelled');
    });

    test('should cancel a processing order', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      const cancelled = processor.cancelOrder(order.id);
      expect(cancelled.status).toBe('cancelled');
    });

    test('should throw error when cancelling non-existent order', () => {
      expect(() => processor.cancelOrder('invalid-id')).toThrow('Order not found');
    });
  });

  describe('addItemToOrder', () => {
    test('should add new item to order', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const newItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 2 };
      const updatedOrder = processor.addItemToOrder(order.id, newItem);

      expect(updatedOrder.items).toHaveLength(2);
      expect(updatedOrder.items[1]).toEqual(newItem);
    });

    test('should increase quantity if item already exists', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 2 }
      ];
      const order = processor.createOrder('C1', items);
      const additionalItem: OrderItem = { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 3 };
      const updatedOrder = processor.addItemToOrder(order.id, additionalItem);

      expect(updatedOrder.items).toHaveLength(1);
      expect(updatedOrder.items[0].quantity).toBe(5);
    });

    test('should throw error if order not found', () => {
      const item: OrderItem = { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 };
      expect(() => processor.addItemToOrder('invalid-id', item)).toThrow('Order not found');
    });

    test('should throw error if order is not pending', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      const newItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 1 };
      expect(() => processor.addItemToOrder(order.id, newItem)).toThrow('Can only add items to pending orders');
    });

    test('should throw error if item quantity is not positive', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const invalidItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 0 };
      expect(() => processor.addItemToOrder(order.id, invalidItem)).toThrow('Item quantity must be positive');
    });

    test('should update updatedAt timestamp', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const originalTime = order.updatedAt;
      const newItem: OrderItem = { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 1 };
      const updatedOrder = processor.addItemToOrder(order.id, newItem);
      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThanOrEqual(originalTime.getTime());
    });
  });

  describe('removeItemFromOrder', () => {
    test('should remove item from order', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 },
        { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 2 }
      ];
      const order = processor.createOrder('C1', items);
      const updatedOrder = processor.removeItemFromOrder(order.id, 'P1');

      expect(updatedOrder.items).toHaveLength(1);
      expect(updatedOrder.items[0].productId).toBe('P2');
    });

    test('should throw error if order not found', () => {
      expect(() => processor.removeItemFromOrder('invalid-id', 'P1')).toThrow('Order not found');
    });

    test('should throw error if order is not pending', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.updateStatus(order.id, 'processing');
      expect(() => processor.removeItemFromOrder(order.id, 'P1')).toThrow('Can only remove items from pending orders');
    });

    test('should throw error if item not found', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      expect(() => processor.removeItemFromOrder(order.id, 'P2')).toThrow('Item not found in order');
    });

    test('should delete order and throw error if last item is removed', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      expect(() => processor.removeItemFromOrder(order.id, 'P1')).toThrow('Order deleted as it has no items');
      expect(processor.getOrder(order.id)).toBeUndefined();
    });

    test('should update updatedAt timestamp', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 10.0, quantity: 1 },
        { productId: 'P2', name: 'Product 2', price: 20.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      const originalTime = order.updatedAt;
      const updatedOrder = processor.removeItemFromOrder(order.id, 'P1');
      expect(updatedOrder.updatedAt.getTime()).toBeGreaterThanOrEqual(originalTime.getTime());
    });
  });

  describe('getOrderSummary', () => {
    test('should return formatted order summary', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 2 }
      ];
      const order = processor.createOrder('C1', items, 10.0);
      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain(`Order: ${order.id}`);
      expect(summary).toContain('Customer: C1');
      expect(summary).toContain('Status: pending');
      expect(summary).toContain('Items: 1');
      expect(summary).toContain('Subtotal: $200.00');
      expect(summary).toContain('Tax: $20.00');
      expect(summary).toContain('Shipping: $10.00');
      expect(summary).toContain('Discount: $0.00');
      expect(summary).toContain('Total: $230.00');
    });

    test('should include discount in summary when applied', () => {
      const items: OrderItem[] = [
        { productId: 'P1', name: 'Product 1', price: 100.0, quantity: 1 }
      ];
      const order = processor.createOrder('C1', items);
      processor.applyDiscount(order.id, 15.0);
      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Discount: $15.00');
    });

    test('should throw error if order not found', () => {
      expect(() => processor.getOrderSummary('invalid-id')).toThrow('Order not found');
    });
  });
});
