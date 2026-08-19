export interface FAQItem {
  question: string;
  answer: string;
  category: 'Delivery & COD' | 'Returns & Refunds' | 'Order Tracking' | 'Payments & Security' | 'Products & Warranty';
}

export const faqItems: FAQItem[] = [
  {
    category: 'Delivery & COD',
    question: 'Do you offer Cash on Delivery (COD)?',
    answer: 'Yes! We offer convenient Cash on Delivery across all major regions. You can verify your order details at the door before handing payment to the delivery agent.'
  },
  {
    category: 'Delivery & COD',
    question: 'How long does shipping take?',
    answer: 'Standard delivery takes 2 to 4 business days. Express shipping options are available at checkout for 24-48 hour delivery in select metropolitan cities.'
  },
  {
    category: 'Delivery & COD',
    question: 'Is delivery free?',
    answer: 'Delivery is 100% FREE on all orders over $50 (or equivalent currency). For orders below $50, a nominal flat rate shipping fee of $4.99 applies.'
  },
  {
    category: 'Order Tracking',
    question: 'How can I track my order status?',
    answer: 'Once your order is placed, you will receive an instant confirmation with an Order Number (e.g. VEL-892410). You can enter your Order Number and phone/email on our Track Order page to view real-time updates.'
  },
  {
    category: 'Order Tracking',
    question: 'Can I cancel or modify my order after placing it?',
    answer: 'You can cancel or modify your order within 2 hours of placing it by visiting your Account dashboard or contacting customer support before the package enters the processing stage.'
  },
  {
    category: 'Returns & Refunds',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day hassle-free return policy. If you are not completely satisfied with your purchase, you can return unused items in original packaging for a full refund or exchange.'
  },
  {
    category: 'Returns & Refunds',
    question: 'How long does it take to process a refund?',
    answer: 'Refunds are inspected and processed within 2-3 business days after our warehouse receives the returned item. Cash on Delivery returns are refunded via direct bank transfer or store credit.'
  },
  {
    category: 'Payments & Security',
    question: 'What payment methods do you accept?',
    answer: 'We accept Cash on Delivery (COD), Visa, MasterCard, American Express, Apple Pay, Google Pay, and encrypted online banking gateways.'
  },
  {
    category: 'Payments & Security',
    question: 'Is my credit card & personal information safe?',
    answer: 'Absolutely. All online transactions are protected using industry-standard 256-bit SSL encryption. We never store credit card security codes on our servers.'
  },
  {
    category: 'Products & Warranty',
    question: 'Are all products authentic and original?',
    answer: 'Yes, 100% of VELORA products are sourced directly from verified manufacturer distributors and covered by full manufacturer warranty.'
  },
  {
    category: 'Products & Warranty',
    question: 'What warranty comes with electronics and smart appliances?',
    answer: 'All electronic gadgets and kitchen appliances come with a minimum 1-Year Official VELORA Warranty card included inside the package.'
  }
];
