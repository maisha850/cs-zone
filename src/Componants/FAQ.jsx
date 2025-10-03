import React from 'react';

const FAQ = () => {
    return (
        <div className='flex justify-center py-20'>
            <div className="join join-vertical bg-base-100">
  <div className="collapse collapse-arrow join-item border-base-300 border">
    <input type="radio" name="my-accordion-4" defaultChecked />
    <div className="collapse-title font-semibold">How do I book a ticket?</div>
    <div className="collapse-content text-sm">To book a ticket, search for your event or travel route, select your preferred seat or category, and proceed with payment through our secure checkout system.</div>
  </div>
  <div className="collapse collapse-arrow join-item border-base-300 border">
    <input type="radio" name="my-accordion-4" />
    <div className="collapse-title font-semibold">Can I cancel or refund my ticket?</div>
    <div className="collapse-content text-sm">Yes, cancellations and refunds depend on the event or travel provider’s policy. Please check the refund policy before purchasing.</div>
  </div>
  <div className="collapse collapse-arrow join-item border-base-300 border">
    <input type="radio" name="my-accordion-4" />
    <div className="collapse-title font-semibold">Are service fees included in the ticket price?</div>
    <div className="collapse-content text-sm">Service fees are shown separately during checkout. The final amount will include ticket price, service fee, and applicable taxes.</div>
  </div>
</div>
        </div>
    );
};

export default FAQ;