export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  discount?: number;
  shippingCost: number;
}

export class OrderProcessor {
  private orders: Map<string, Order> = new Map();
  private readonly taxRate = 0.1;

  createOrder(customerId: string, items: OrderItem[], shippingCost: number = 5.99): Order {
    if (!customerId) {
      throw new Error('Customer ID is required');
    }
    if (!items || items.length === 0) {
      throw new Error('Order must have at least one item');
    }

    for (const item of items) {
      if (item.quantity <= 0) {
        throw new Error('Item quantity must be positive');
      }
      if (item.price < 0) {
        throw new Error('Item price cannot be negative');
      }
    }

    const order: Order = {
      id: this.generateOrderId(),
      customerId,
      items,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
      shippingCost
    };

    this.orders.set(order.id, order);
    return order;
  }

  private generateOrderId(): string {
    return `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
  }

  calculateSubtotal(order: Order): number {
    return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  calculateTax(order: Order): number {
    return this.calculateSubtotal(order) * this.taxRate;
  }

  calculateTotal(order: Order): number {
    const subtotal = this.calculateSubtotal(order);
    const tax = this.calculateTax(order);
    const discount = order.discount || 0;
    return subtotal + tax + order.shippingCost - discount;
  }

  applyDiscount(orderId: string, discountAmount: number): Order {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error('Order not found');
    }
    if (order.status !== 'pending') {
      throw new Error('Can only apply discount to pending orders');
    }
    if (discountAmount < 0) {
      throw new Error('Discount cannot be negative');
    }

    const subtotal = this.calculateSubtotal(order);
    if (discountAmount > subtotal) {
      throw new Error('Discount cannot exceed subtotal');
    }

    order.discount = discountAmount;
    order.updatedAt = new Date();
    return order;
  }

  updateStatus(orderId: string, newStatus: Order['status']): Order {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    const validTransitions: Record<Order['status'], Order['status'][]> = {
      pending: ['processing', 'cancelled'],
      processing: ['shipped', 'cancelled'],
      shipped: ['delivered'],
      delivered: [],
      cancelled: []
    };

    if (!validTransitions[order.status].includes(newStatus)) {
      throw new Error(`Invalid status transition from ${order.status} to ${newStatus}`);
    }

    order.status = newStatus;
    order.updatedAt = new Date();
    return order;
  }

  getOrder(orderId: string): Order | undefined {
    return this.orders.get(orderId);
  }

  getOrdersByCustomer(customerId: string): Order[] {
    return Array.from(this.orders.values()).filter(
      order => order.customerId === customerId
    );
  }

  getOrdersByStatus(status: Order['status']): Order[] {
    return Array.from(this.orders.values()).filter(
      order => order.status === status
    );
  }

  cancelOrder(orderId: string): Order {
    return this.updateStatus(orderId, 'cancelled');
  }

  addItemToOrder(orderId: string, item: OrderItem): Order {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error('Order not found');
    }
    if (order.status !== 'pending') {
      throw new Error('Can only add items to pending orders');
    }
    if (item.quantity <= 0) {
      throw new Error('Item quantity must be positive');
    }

    const existingItem = order.items.find(i => i.productId === item.productId);
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      order.items.push(item);
    }

    order.updatedAt = new Date();
    return order;
  }

  removeItemFromOrder(orderId: string, productId: string): Order {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error('Order not found');
    }
    if (order.status !== 'pending') {
      throw new Error('Can only remove items from pending orders');
    }

    const itemIndex = order.items.findIndex(i => i.productId === productId);
    if (itemIndex === -1) {
      throw new Error('Item not found in order');
    }

    order.items.splice(itemIndex, 1);

    if (order.items.length === 0) {
      this.orders.delete(orderId);
      throw new Error('Order deleted as it has no items');
    }

    order.updatedAt = new Date();
    return order;
  }

  getOrderSummary(orderId: string): string {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    const subtotal = this.calculateSubtotal(order);
    const tax = this.calculateTax(order);
    const total = this.calculateTotal(order);

    return `
Order: ${order.id}
Customer: ${order.customerId}
Status: ${order.status}
Items: ${order.items.length}
Subtotal: $${subtotal.toFixed(2)}
Tax: $${tax.toFixed(2)}
Shipping: $${order.shippingCost.toFixed(2)}
Discount: $${(order.discount || 0).toFixed(2)}
Total: $${total.toFixed(2)}
    `.trim();
  }
}
