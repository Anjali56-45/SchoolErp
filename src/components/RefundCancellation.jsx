import React from "react";
 
export default function RefundCancellation() {
  return (
<div
      className="min-h-screen bg-gray-100 py-6 sm:py-10 px-4"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* WHITE BOX START */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6 sm:p-10">

        <div className="flex justify-center mt-6 sm:mt-8">
            <img src="/logos.png" alt="Logo" className="h-16 sm:h-20 w-auto" />
        </div>

        <h1 className="text-xl sm:text-3xl font-medium mt-4 mb-8 sm:mb-12 text-center">
          Refund & Cancellation Policy
        </h1>
 
        <div className="space-y-4 text-gray-500 text-sm sm:text-base leading-7 sm:leading-8">
          <p>
            1. General Terms and Acceptance
            This website, Overseaslogistic.com, is owned and operated by Overseas Logistics Pvt Ltd (hereinafter referred to as "Overseas," "Company," "we," or "us").
 
            PLEASE READ THIS POLICY CAREFULLY. IF YOU (THE "CUSTOMER") DO NOT WISH TO BE BOUND BY THESE TERMS AND CONDITIONS, KINDLY REFRAIN FROM ACCESSING THE WEBSITE OR BOOKING ANY CONSIGNMENT. ANY BOOKING OF SERVICE MADE ON THIS SITE SHALL BE DEEMED TO BE AN ACCEPTANCE OF THIS POLICY.
 
            We reserve the right to change these Terms and Conditions from time to time, at any time, with or without notice to you, by posting such changes on the website.
            This agreement was written in English (India). To the extent any translated version of this agreement conflicts with the English version, the English version controls.
          </p>
          <h2 className="text-lg sm:text-xl font-medium mt-6 mb-3">2. Payment and Billing</h2>
 
          <ul className="list-disc pl-4 sm:pl-6 space-y-3">
            <li>Rates: You agree to pay the Company according to the rates displayed on the website at the time of booking. All rates are subject to change without prior notice.</li>
            <li>Additional Costs: In the event of any additional costs incurred during the course of delivery (such as ODA charges, government levies, duties, taxes, etc.), these costs will be charged to you separately.</li>
            <li>Invoicing: The Customer will pay for the service as per the invoice raised at periodical intervals, along with any additional costs incurred.</li>
            <li>Late Fees: If the Customer fails to make any payment within fifteen (15) days of the billing date, late charges will apply at the rate of 1.5% per month on the unpaid amount.</li>
            <li>Non-Payment: If a bill remains unpaid for sixty (60) days, the Company shall have the option to (1) terminate this Agreement and/or (2) withhold all services.</li>
          </ul>
 
          <h2 className="text-lg sm:text-xl font-medium mt-6 mb-3">3. Acceptable Payment Methods</h2>
          <p>
            By booking with Overseaslogistic.com, you authorize Overseas Logistics and its agents to transact with your bank or payment gateway to obtain the necessary information to process payments, resolve billing disputes, and manage your booking.
          </p>
          <p>We accept the following payment methods:</p>
          <ul className="list-disc pl-4 sm:pl-6 space-y-3">
            <li>Credit Cards (MasterCard or Visa)</li>
            <li>International Debit Cards (Visa or MasterCard)</li>
            <li>Net Banking</li>
            <li>Indian Bank Debit Cards</li>
          </ul>
          <p>Account Security: We will never ask you to provide your online banking customer name or password ("Account Access Data"). We do not want this information, and you agree not to provide it to us. Overseas will not be liable for any loss or damage to you due to the use or misuse of your information, except in an event of gross omission by the Company.</p>
 
          <h2 className="text-lg sm:text-xl font-medium mt-6 mb-3">4. Online Payments and Security</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-3">
            <li>Payment Gateway: We use third-party payment gateways, such as HDFC Payment Gateway, to facilitate online payments.</li>
            <li>Security and Data Risk: We and our payment partners have implemented technical and organizational measures to secure your personal information. However, we cannot guarantee that unauthorized third parties will never be able to defeat those measures or use your personal information for improper purposes. You acknowledge that you provide your personal information at your own risk.</li>
            <li>Liability: Overseas and our payment providers assume no liability for any monetary or other damage suffered by you on account of: The delay, failure, interruption, or corruption of any data transmitted in connection with the use of the payment gateway. Any interruption or errors in the operation of the payment gateway. Misuse, hacking, theft, or fraud of personal data transmitted over the Internet, as we have no control over such matters.</li>
            <li>Server Issues and Duplicate Payments: If the website or payment gateway experiences server issues (like 'slow down' or 'session timeout'), you must take the following steps: Before attempting a second payment, check your bank account to see if it has been debited. If your account has been debited, do not make a duplicate payment. Contact us immediately to confirm the payment. If your account has not been debited, you may initiate a fresh transaction. Under no circumstances shall Overseas be held responsible for fraudulent or duplicate transactions. Your Responsibility for Card/Account: You agree that the debit/credit card or bank details you provide are correct and accurate. You warrant that you are fully and lawfully entitled to use such card or account and that sufficient credit is available to cover the transaction. Your Account Responsibility: You are responsible for keeping your Customer ID and Password secure and confidential. You are responsible for all transactions made under your Customer ID.</li>
          </ul>
 
          <h2 className="text-lg sm:text-xl font-medium mt-6 mb-3">5. Cancellation Policy</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-3">
            <li>Policy in Effect: The Cancellation Policy is dynamic and may change. The policy prevailing at the time you book your service will be the applicable policy.</li>
            <li>Free Cancellation: Overseas offers free cancellation for all bookings only if the consignment has not physically reached any of our branches or HUBs. We do not levy any cancellation fees of our own in this case.</li>
            <li>Cancellation After Service Availment: Any request for cancellation or a fee refund after a service has been availed (e.g., after pickup) on account of any alleged service deficiency is subject to approval by the appropriate authorities at Overseas.</li>
            <li>Force Majeure: Any delay, loss, or damage to the shipment because of a force majeure event would not be eligible for a refund.</li>
            <li>How to Cancel: Only cancellation requests made either online or by email to our customer support team will be entertained.</li>
            <li>Amendments: Overseas may accept amendments to a booking at its sole discretion.</li>
          </ul>
 
          <h2 className="text-lg sm:text-xl font-medium mt-6 mb-3">6. Refund Policy</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-3">
            <li>Refund Timeline: Refunded amounts are generally returned within 7 business days. However, the time required for the funds to be credited to your account is determined by your financial institution.</li>
            <li>Grounds for Non-Refund: Overseas has no obligation to issue a refund if: You cannot provide us with the full and accurate information required to complete the refund. The refund request has already been processed by our payment gateway. The refund is requested to be sent to a different financial institution than the one that made the original payment. We did not receive the original payment for which the refund is requested due to force majeure or other causes beyond our direct control.</li>
            <li>Delays: Refunds requiring special handling, or requests made after 90 days, may result in a delayed return of funds and may require you to supply additional documentation.</li>
            <li>Chargebacks and Fraudulent Transactions: Chargebacks: In the event of a claim for a "Chargeback" (a transaction that is refused or charged back by the bank), you must immediately approach Overseas with your claim details. No claims for refund/chargeback shall be made to the Payment Service Provider. Fraud/Duplicate Transactions: You must contact Overseas directly for any fraudulent or duplicate transactions. Such issues will be addressed by us in line with our policies.</li>
            <li>Bank Fees: Your bank may debit its own separate charges from refunds made to your credit card or bank account. These fees are not controlled by Overseas.</li>
          </ul>
        </div>
      </div>
    </div>
    
    
  );
}