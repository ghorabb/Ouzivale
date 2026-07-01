function RefundsAndExchanges() {
  return (
    <div className="mx-auto mt-14 max-w-7xl rounded-2xl bg-Beige px-4 py-12 text-gray-800 shadow-lg">
      <h1 className="mb-2 text-center text-3xl font-bold text-mainColor">
        Refunds & Exchanges
      </h1>

      <div className="space-y-6 leading-relaxed text-gray-700">
        <p>
          We want you to love what you ordered! Due to the nature of our
          products, we unfortunately do not offer returns or exchanges once an
          order has been placed.
        </p>

        <div>
          <h2 className="font-semibold text-mainColor">Damaged Items</h2>
          <p>
            If your order arrives damaged, we’ve got you covered. Please send us
            a clear <strong>photo or video</strong> of the damaged item within{' '}
            <strong>24 hours</strong> of receiving your order.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Resolution Process</h2>
          <p>
            Once we receive and review your claim, our team will inspect the
            issue and arrange a suitable solution, either through a replacement
            or compensation, depending on the situation.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RefundsAndExchanges;
