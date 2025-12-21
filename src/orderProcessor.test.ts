import { OrderProcessor, Order, OrderItem } from './orderProcessor';

describe('OrderProcessor', () => {
  let processor: OrderProcessor;

  beforeEach(() => {
    processor = new OrderProcessor();
  });

  describe('createOrder', () => {
    const validItems: OrderItem[] = [
      { productId: 'p1', name: 'Product 1', price: 10, quantity: 2 },
      { productId: 'p2', name: 'Product 2', price: 20, quantity: 1 }
    ];

    test('should create order with valid data', () => {
      const order = processor.createOrder('customer123', validItems);

      expect(order).toBeDefined();
      expect(order.id).toMatch(/^ORD-\d+-[a-z0-9]+$/);
      expect(order.customerId).toBe('customer123');
      expect(order.items).toEqual(validItems);
      expect(order.status).toBe('pending');
      expect(order.shippingCost).toBe(5.99);
      expect(order.createdAt).toBeInstanceOf(Date);
      expect(order.updatedAt).toBeInstanceOf(Date);
    });

    test('should create order with custom shipping cost', () => {
      const order = processor.createOrder('customer123', validItems, 10.99);

      expect(order.shippingCost).toBe(10.99);
    });

    test('should throw error when customer ID is empty', () => {
      expect(() => processor.createOrder('', validItems)).toThrow('Customer ID is required');
    });

    test('should throw error when items array is empty', () => {
      expect(() => processor.createOrder('customer123', [])).toThrow('Order must have at least one item');
    });

    test('should throw error when items is null', () => {
      expect(() => processor.createOrder('customer123', null as any)).toThrow('Order must have at least one item');
    });

    test('should throw error when item quantity is zero', () => {
      const invalidItems = [{ productId: 'p1', name: 'Product 1', price: 10, quantity: 0 }];
      expect(() => processor.createOrder('customer123', invalidItems)).toThrow('Item quantity must be positive');
    });

    test('should throw error when item quantity is negative', () => {
      const invalidItems = [{ productId: 'p1', name: 'Product 1', price: 10, quantity: -1 }];
      expect(() => processor.createOrder('customer123', invalidItems)).toThrow('Item quantity must be positive');
    });

    test('should throw error when item price is negative', () => {
      const invalidItems = [{ productId: 'p1', name: 'Product 1', price: -10, quantity: 1 }];
      expect(() => processor.createOrder('customer123', invalidItems)).toThrow('Item price cannot be negative');
    });

    test('should allow zero price items', () => {
      const freeItems = [{ productId: 'p1', name: 'Free Product', price: 0, quantity: 1 }];
      const order = processor.createOrder('customer123', freeItems);

      expect(order).toBeDefined();
      expect(order.items[0].price).toBe(0);
    });
  });

  describe('calculateSubtotal', () => {
    test('should calculate subtotal correctly', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 10, quantity: 2 },
        { productId: 'p2', name: 'Product 2', price: 20, quantity: 3 }
      ];
      const order = processor.createOrder('customer123', items);

      const subtotal = processor.calculateSubtotal(order);

      expect(subtotal).toBe(80); // (10*2) + (20*3)
    });

    test('should return zero for order with zero-priced items', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Free Product', price: 0, quantity: 5 }
      ];
      const order = processor.createOrder('customer123', items);

      const subtotal = processor.calculateSubtotal(order);

      expect(subtotal).toBe(0);
    });
  });

  describe('calculateTax', () => {
    test('should calculate tax as 10% of subtotal', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const tax = processor.calculateTax(order);

      expect(tax).toBe(10); // 10% of 100
    });
  });

  describe('calculateTotal', () => {
    test('should calculate total correctly without discount', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items, 10);

      const total = processor.calculateTotal(order);

      expect(total).toBe(120); // subtotal(100) + tax(10) + shipping(10)
    });

    test('should calculate total correctly with discount', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items, 10);
      processor.applyDiscount(order.id, 20);

      const total = processor.calculateTotal(order);

      expect(total).toBe(100); // subtotal(100) + tax(10) + shipping(10) - discount(20)
    });
  });

  describe('applyDiscount', () => {
    test('should apply discount to pending order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const updatedOrder = processor.applyDiscount(order.id, 10);

      expect(updatedOrder.discount).toBe(10);
      expect(updatedOrder.updatedAt).not.toEqual(order.createdAt);
    });

    test('should throw error when order not found', () => {
      expect(() => processor.applyDiscount('non-existent-id', 10)).toThrow('Order not found');
    });

    test('should throw error when order is not pending', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');

      expect(() => processor.applyDiscount(order.id, 10)).toThrow('Can only apply discount to pending orders');
    });

    test('should throw error when discount is negative', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      expect(() => processor.applyDiscount(order.id, -10)).toThrow('Discount cannot be negative');
    });

    test('should throw error when discount exceeds subtotal', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      expect(() => processor.applyDiscount(order.id, 150)).toThrow('Discount cannot exceed subtotal');
    });

    test('should allow discount equal to subtotal', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const updatedOrder = processor.applyDiscount(order.id, 100);

      expect(updatedOrder.discount).toBe(100);
    });
  });

  describe('updateStatus', () => {
    test('should update status from pending to processing', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const updatedOrder = processor.updateStatus(order.id, 'processing');

      expect(updatedOrder.status).toBe('processing');
    });

    test('should update status from pending to cancelled', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const updatedOrder = processor.updateStatus(order.id, 'cancelled');

      expect(updatedOrder.status).toBe('cancelled');
    });

    test('should update status from processing to shipped', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');

      const updatedOrder = processor.updateStatus(order.id, 'shipped');

      expect(updatedOrder.status).toBe('shipped');
    });

    test('should update status from shipped to delivered', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');

      const updatedOrder = processor.updateStatus(order.id, 'delivered');

      expect(updatedOrder.status).toBe('delivered');
    });

    test('should throw error for invalid status transition', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      expect(() => processor.updateStatus(order.id, 'delivered')).toThrow('Invalid status transition');
    });

    test('should throw error when trying to update delivered order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');
      processor.updateStatus(order.id, 'shipped');
      processor.updateStatus(order.id, 'delivered');

      expect(() => processor.updateStatus(order.id, 'cancelled')).toThrow('Invalid status transition');
    });

    test('should throw error when order not found', () => {
      expect(() => processor.updateStatus('non-existent-id', 'processing')).toThrow('Order not found');
    });
  });

  describe('getOrder', () => {
    test('should retrieve existing order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const retrieved = processor.getOrder(order.id);

      expect(retrieved).toBeDefined();
      expect(retrieved?.id).toBe(order.id);
    });

    test('should return undefined for non-existent order', () => {
      const retrieved = processor.getOrder('non-existent-id');

      expect(retrieved).toBeUndefined();
    });
  });

  describe('getOrdersByCustomer', () => {
    test('should return all orders for a customer', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      processor.createOrder('customer123', items);
      processor.createOrder('customer123', items);
      processor.createOrder('customer456', items);

      const orders = processor.getOrdersByCustomer('customer123');

      expect(orders).toHaveLength(2);
      expect(orders.every(o => o.customerId === 'customer123')).toBe(true);
    });

    test('should return empty array when customer has no orders', () => {
      const orders = processor.getOrdersByCustomer('non-existent-customer');

      expect(orders).toHaveLength(0);
    });
  });

  describe('getOrdersByStatus', () => {
    test('should return all orders with given status', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order1 = processor.createOrder('customer123', items);
      const order2 = processor.createOrder('customer456', items);
      processor.updateStatus(order1.id, 'processing');

      const pendingOrders = processor.getOrdersByStatus('pending');
      const processingOrders = processor.getOrdersByStatus('processing');

      expect(pendingOrders).toHaveLength(1);
      expect(pendingOrders[0].id).toBe(order2.id);
      expect(processingOrders).toHaveLength(1);
      expect(processingOrders[0].id).toBe(order1.id);
    });

    test('should return empty array when no orders have the status', () => {
      const orders = processor.getOrdersByStatus('delivered');

      expect(orders).toHaveLength(0);
    });
  });

  describe('cancelOrder', () => {
    test('should cancel pending order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      const cancelledOrder = processor.cancelOrder(order.id);

      expect(cancelledOrder.status).toBe('cancelled');
    });

    test('should cancel processing order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');

      const cancelledOrder = processor.cancelOrder(order.id);

      expect(cancelledOrder.status).toBe('cancelled');
    });

    test('should throw error when order not found', () => {
      expect(() => processor.cancelOrder('non-existent-id')).toThrow('Order not found');
    });
  });

  describe('addItemToOrder', () => {
    test('should add new item to order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      const newItem: OrderItem = { productId: 'p2', name: 'Product 2', price: 50, quantity: 2 };

      const updatedOrder = processor.addItemToOrder(order.id, newItem);

      expect(updatedOrder.items).toHaveLength(2);
      expect(updatedOrder.items[1]).toEqual(newItem);
    });

    test('should increase quantity when adding existing item', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 2 }
      ];
      const order = processor.createOrder('customer123', items);
      const additionalItem: OrderItem = { productId: 'p1', name: 'Product 1', price: 100, quantity: 3 };

      const updatedOrder = processor.addItemToOrder(order.id, additionalItem);

      expect(updatedOrder.items).toHaveLength(1);
      expect(updatedOrder.items[0].quantity).toBe(5);
    });

    test('should throw error when order not found', () => {
      const item: OrderItem = { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 };
      expect(() => processor.addItemToOrder('non-existent-id', item)).toThrow('Order not found');
    });

    test('should throw error when order is not pending', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');
      const item: OrderItem = { productId: 'p2', name: 'Product 2', price: 50, quantity: 1 };

      expect(() => processor.addItemToOrder(order.id, item)).toThrow('Can only add items to pending orders');
    });

    test('should throw error when item quantity is zero', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      const item: OrderItem = { productId: 'p2', name: 'Product 2', price: 50, quantity: 0 };

      expect(() => processor.addItemToOrder(order.id, item)).toThrow('Item quantity must be positive');
    });

    test('should throw error when item quantity is negative', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      const item: OrderItem = { productId: 'p2', name: 'Product 2', price: 50, quantity: -1 };

      expect(() => processor.addItemToOrder(order.id, item)).toThrow('Item quantity must be positive');
    });
  });

  describe('removeItemFromOrder', () => {
    test('should remove item from order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 },
        { productId: 'p2', name: 'Product 2', price: 50, quantity: 2 }
      ];
      const order = processor.createOrder('customer123', items);

      const updatedOrder = processor.removeItemFromOrder(order.id, 'p1');

      expect(updatedOrder.items).toHaveLength(1);
      expect(updatedOrder.items[0].productId).toBe('p2');
    });

    test('should throw error when order not found', () => {
      expect(() => processor.removeItemFromOrder('non-existent-id', 'p1')).toThrow('Order not found');
    });

    test('should throw error when order is not pending', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);
      processor.updateStatus(order.id, 'processing');

      expect(() => processor.removeItemFromOrder(order.id, 'p1')).toThrow('Can only remove items from pending orders');
    });

    test('should throw error when item not found in order', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      expect(() => processor.removeItemFromOrder(order.id, 'p2')).toThrow('Item not found in order');
    });

    test('should delete order and throw error when removing last item', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items);

      expect(() => processor.removeItemFromOrder(order.id, 'p1')).toThrow('Order deleted as it has no items');

      const retrieved = processor.getOrder(order.id);
      expect(retrieved).toBeUndefined();
    });
  });

  describe('getOrderSummary', () => {
    test('should return formatted order summary', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 2 }
      ];
      const order = processor.createOrder('customer123', items, 10);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain(`Order: ${order.id}`);
      expect(summary).toContain('Customer: customer123');
      expect(summary).toContain('Status: pending');
      expect(summary).toContain('Items: 1');
      expect(summary).toContain('Subtotal: $200.00');
      expect(summary).toContain('Tax: $20.00');
      expect(summary).toContain('Shipping: $10.00');
      expect(summary).toContain('Discount: $0.00');
      expect(summary).toContain('Total: $230.00');
    });

    test('should show discount in summary when applied', () => {
      const items: OrderItem[] = [
        { productId: 'p1', name: 'Product 1', price: 100, quantity: 1 }
      ];
      const order = processor.createOrder('customer123', items, 10);
      processor.applyDiscount(order.id, 15);

      const summary = processor.getOrderSummary(order.id);

      expect(summary).toContain('Discount: $15.00');
      expect(summary).toContain('Total: $105.00');
    });

    test('should throw error when order not found', () => {
      expect(() => processor.getOrderSummary('non-existent-id')).toThrow('Order not found');
    });
  });
});
