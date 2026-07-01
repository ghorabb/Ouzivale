function ShippingAndDelivery() {
  return (
    <div className="mx-auto mt-14 max-w-7xl rounded-2xl bg-Beige px-4 py-12 text-gray-800 shadow-lg">
      <h1 className="mb-2 text-center text-3xl font-bold text-mainColor">
        Shipping & Delivery
      </h1>

      <div className="space-y-6 leading-relaxed text-gray-700">
        <p>
          We deliver across Egypt through our trusted courier partner{' '}
          <strong className="text-mainColor">Mylerz</strong>, ensuring safe and
          reliable delivery of your orders.
        </p>

        <div>
          <h2 className="font-semibold text-mainColor">Delivery Timeline</h2>
          <p>
            Most orders are delivered within <strong>1–3 working days</strong>.
            Delivery times may vary depending on your location and order volume.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Shipping Fees</h2>
          <p>
            Shipping fees are paid by the customer and will be clearly added to
            your total amount during checkout.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Delivery Updates</h2>
          <p>
            In the event of any unexpected delays, our team will contact you
            promptly to keep you informed and ensure transparency throughout the
            delivery process.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ShippingAndDelivery;
