function TermsAndConditions() {
  return (
    <div className="mx-auto mt-14 max-w-7xl rounded-2xl bg-Beige px-4 py-12 text-gray-800 shadow-lg">
      <h1 className="mb-2 text-center text-3xl font-bold text-mainColor">
        Terms & Conditions
      </h1>

      <p className="mb-10 text-center text-sm text-gray-600">
        Last Updated: January 2026
      </p>

      <ul className="space-y-6 text-base leading-relaxed">
        {/* 1. General */}
        <li>
          <span className="font-semibold text-mainColor">1. General</span>
          <p className="mt-2">
            By accessing and placing an order on our website{' '}
            <strong className="text-mainColor">www.ouzivale.com</strong>, you
            confirm that you agree to be bound by these Terms & Conditions. If
            you do not agree, please do not use our website.
          </p>
        </li>

        {/* 2. Products & Availability */}
        <li>
          <span className="font-semibold text-mainColor">
            2. Products & Availability
          </span>
          <p className="mt-2">
            We make every effort to display the colors and images of our mugs
            accurately. However, we cannot guarantee that your device’s display
            will be 100% accurate.
          </p>
          <p className="mt-2">
            All products are subject to availability. We reserve the right to
            limit the quantity of products we supply or discontinue any product
            at any time without prior notice.
          </p>
        </li>

        {/* 3. Pricing & Payments */}
        <li>
          <span className="font-semibold text-mainColor">
            3. Pricing & Payments
          </span>
          <p className="mt-2">
            All prices are listed in Egyptian Pounds (EGP).
          </p>
          <p className="mt-2">
            We reserve the right to change prices at any time without prior
            notice.
          </p>
          <p className="mt-2">
            Payment must be completed at the time of checkout. Orders will not
            be processed until payment is confirmed.
          </p>
        </li>

        {/* 4. Shipping & Delivery */}
        <li>
          <span className="font-semibold text-mainColor">
            4. Shipping & Delivery
          </span>
          <p className="mt-2">
            Please refer to our Shipping Policy for detailed information on
            delivery times and costs.
          </p>
          <p className="mt-2">
            We are not responsible for delays caused by the courier company or
            events beyond our control, including force majeure.
          </p>
          <p className="mt-2">
            It is the customer’s responsibility to provide an accurate and
            complete shipping address.
          </p>
        </li>

        {/* 5. Returns & Refunds */}
        <li>
          <span className="font-semibold text-mainColor">
            5. Returns & Refunds
          </span>
          <p className="mt-2">
            All sales are final. We do not accept returns or exchanges unless
            the item arrives damaged.
          </p>
          <p className="mt-2">
            Claims for damaged items must be made within 24 hours of delivery
            and must include clear proof such as photos or videos.
          </p>
        </li>

        {/* 6. User Conduct */}
        <li>
          <span className="font-semibold text-mainColor">6. User Conduct</span>
          <p className="mt-2">
            You agree not to use our products for any illegal or unauthorized
            purpose. You must not transmit any viruses, malware, or any code of
            a destructive nature.
          </p>
        </li>

        {/* 7. Intellectual Property */}
        <li>
          <span className="font-semibold text-mainColor">
            7. Intellectual Property
          </span>
          <p className="mt-2">
            All content on this website, including text, graphics, logos,
            images, and product designs, is the property of our company and is
            protected by copyright laws.
          </p>
          <p className="mt-2">
            You may not reproduce, distribute, or use any content without
            express written permission.
          </p>
        </li>

        {/* 8. Limitation of Liability */}
        <li>
          <span className="font-semibold text-mainColor">
            8. Limitation of Liability
          </span>
          <p className="mt-2">
            Our company shall not be liable for any direct, indirect,
            incidental, or consequential damages arising from your use of our
            website or any products purchased through it.
          </p>
        </li>

        {/* 9. Governing Law */}
        <li>
          <span className="font-semibold text-mainColor">9. Governing Law</span>
          <p className="mt-2">
            These Terms & Conditions and any related agreements shall be
            governed by and construed in accordance with the laws of the Arab
            Republic of Egypt.
          </p>
        </li>

        {/* 10. Changes */}
        <li>
          <span className="font-semibold text-mainColor">
            10. Changes to Terms
          </span>
          <p className="mt-2">
            We reserve the right to update or replace any part of these Terms &
            Conditions at any time. It is your responsibility to review this
            page periodically for changes.
          </p>
        </li>
      </ul>
    </div>
  );
}

export default TermsAndConditions;
