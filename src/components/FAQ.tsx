import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items?: FAQItem[];
  className?: string;
}

export const defaultFAQs: FAQItem[] = [
  {
    question: 'How do I place an order?',
    answer: 'Simply browse our products, add items to your cart, and proceed to checkout. You can checkout as a guest or create an account. Fill in your shipping details, choose a payment method, and confirm your order.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept Credit/Debit Cards, GCash, PayMaya, and Cash on Delivery (COD). All payments are processed securely through our trusted payment partners.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard delivery takes 3-7 business days depending on your location. Metro Manila orders typically arrive within 2-3 days, while provincial deliveries may take 5-7 days.',
  },
  {
    question: 'Is there free shipping?',
    answer: 'Yes! We offer free shipping on all orders over ₱1,500. For orders below this amount, a flat shipping fee of ₱100 applies.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 7-day return policy for unused items in their original packaging. If you receive a damaged or defective product, contact us immediately for a free return or exchange.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order is shipped, you\'ll receive a tracking number via email. You can also track your order anytime using our Order Tracking page by entering your order ID.',
  },
  {
    question: 'How do I become a vendor?',
    answer: 'Click on "Become a Vendor" and fill out the application form with your business details. Our team will review your application within 2-3 business days and get back to you.',
  },
  {
    question: 'How do I contact customer support?',
    answer: 'You can reach us through our Contact page, email us at support@dropxph.com, or message us on our social media channels. Our support team is available 24/7.',
  },
];

export function FAQ({ items = defaultFAQs, className }: FAQProps) {
  return (
    <Accordion type="single" collapsible className={className}>
      {items.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index}`}>
          <AccordionTrigger className="text-left">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
