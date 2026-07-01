function PrivacyAndPolicy() {
  return (
    <div className="mx-auto mt-14 max-w-7xl rounded-2xl bg-Beige px-4 py-12 text-gray-800 shadow-lg">
      <h1 className="mb-2 text-center text-3xl font-bold text-mainColor">
        Privacy Policy
      </h1>

      <p className="mb-6 text-center text-sm text-gray-500">
        Effective Date: January 2026
      </p>

      <div className="space-y-6 leading-relaxed text-gray-700">
        <div>
          <h2 className="font-semibold text-mainColor">Introduction</h2>
          <p>
            Welcome to <strong className="text-mainColor">Ouzivale</strong>. We
            value your privacy and are committed to protecting your personal
            information. This Privacy Policy explains how we collect, use, and
            safeguard your data when you visit our website{' '}
            <strong className="text-mainColor">www.ouzivale.com</strong> and
            purchase our products in Egypt.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">
            Information We Collect
          </h2>
          <p>When you visit our website or place an order, we may collect:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Personal Information:</strong> Name, email address, phone
              number, shipping address, and billing address.
            </li>
            <li>
              <strong>Payment Information:</strong> Payments are processed
              securely through trusted third-party gateways. We do not store
              your full card details on our servers.
            </li>
            <li>
              <strong>Usage Data:</strong> IP address, browser type, device
              information, and site activity collected via cookies.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">
            How We Use Your Information
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>To process and fulfill your orders.</li>
            <li>To communicate order updates and delivery status.</li>
            <li>To provide customer support.</li>
            <li>To improve our website and shopping experience.</li>
            <li>
              To send promotional offers or newsletters (only if you opted in).
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">
            Sharing Your Information
          </h2>
          <p>
            We do not sell your personal data. However, your information may be
            shared with trusted third parties when necessary:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Shipping Partners:</strong>{' '}
              <span className="font-semibold text-mainColor">Mylerz</span> to
              deliver your orders.
            </li>
            <li>
              <strong>Payment Processors:</strong> To securely handle
              transactions.
            </li>
            <li>
              <strong>Legal Authorities:</strong> When required by law or to
              protect our rights.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Cookies</h2>
          <p>
            Our website uses cookies to enhance your browsing experience,
            remember cart items, and analyze website traffic. You may disable
            cookies through your browser settings; however, some features may
            not function properly.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Data Security</h2>
          <p>
            We implement appropriate technical and organizational security
            measures to protect your personal data. While we strive to use
            commercially acceptable means to protect your information, no online
            transmission is completely secure.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Your Rights</h2>
          <p>
            You have the right to access, update, or request deletion of your
            personal data. To exercise these rights, please contact us using the
            details below.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-mainColor">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at{' '}
            <a
              href="mailto:ouzivale.eg@gmail.com"
              className="font-semibold text-mainColor hover:underline"
            >
              ouzivale.eg@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyAndPolicy;
