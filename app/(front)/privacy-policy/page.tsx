export default function PrivacyPolicy() {
  return (
    <div className='max-w-3xl mx-auto p-3'>
      <h1 className='text-3xl font-bold mb-4'>Privacy Policy</h1>
      <p className='mb-4'>
        Welcome to the CNC Lab. Your privacy is important to us. This Privacy
        Policy explains how we collect, use, and protect your information.
      </p>
      <h2 className='text-xl font-semibold mb-2'>Information We Collect</h2>
      <p className='mb-4'>
        When you sign in using Google Authentication, we collect your name and
        email address.
      </p>
      <h2 className='text-xl font-semibold mb-2'>
        How We Use Your Information
      </h2>
      <ul className='list-disc pl-6 mb-4'>
        <li>To authenticate and identify users.</li>
        <li>To provide access to CNC Lab services.</li>
        <li>To communicate important updates and notifications.</li>
      </ul>
      <h2 className='text-xl font-semibold mb-2'>Data Protection</h2>
      <p className='mb-4'>
        We implement security measures to protect your personal data. Your
        information is not shared with third parties except as required by law.
      </p>
      <h2 className='text-xl font-semibold mb-2'>Your Rights</h2>
      <p className='mb-4'>
        You have the right to access, update, or delete your information.
        Contact us for any requests regarding your data.
      </p>
      <h2 className='text-xl font-semibold mb-2'>Contact Us</h2>
      <p className='mb-4'>
        If you have any questions about this Privacy Policy, please contact us
        at{' '}
        <a
          href='mailto:cnc.csku@gmail.com'
          className='text-blue-500 underline'
        >
          cnc.csku@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
