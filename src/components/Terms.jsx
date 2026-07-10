import React from "react";
 
const TermsConditions = () => {
  return (
  <div
  className="min-h-screen bg-gray-100 py-6 sm:py-10 px-4"
  style={{ fontFamily: "Inter, sans-serif" }}
>
  <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6 sm:p-10">
        <div className="flex flex-col items-center mb-6 sm:mb-8">
          <img 
  src="/logos.png" 
  alt="Logo" 
  className="w-32 sm:w-40 h-auto mb-4"
/>
  <h1 className="text-2xl sm:text-4xl font text-gray-500 text-center">
    Terms and Conditions
  </h1>
</div>
 
        <div className="text-gray-600 leading-7 sm:leading-8 text-sm space-y-6">
 
          <p className="text-gray-500 text-sm">Effective Date: November 5, 2025</p>
 
          <p>These General Terms and Conditions of Carriage ("Terms") govern all shipments of products and services managed by Overseas Logistics Pvt. Ltd. ("Overseas Logistics," "we," "us," "our").</p>
 
          <p>These Terms constitute a binding legal agreement between Overseas Logistics and the Shipper, the Consignee, and any other party with an interest in the shipment ("you"). These Terms also extend to protect any agent or independent contractor with whom Overseas Logistics may contract to transport or deliver the shipment.</p>
 
          {/* 1 */}
          <h2 className="text-sm sm:text-base font-meduim text-gray-800 mt-6">1. DEFINITIONS</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>Consignee:</b> The person or entity to whom the shipment is sent.</li>
            <li><b>Convention:</b> The Convention for the Unification of Certain Rules relating to International Carriage by Air (Warsaw, 1929), as amended by the Hague Protocol (1955).</li>
            <li><b>Overseas Logistics:</b> Includes Overseas Logistics Pvt. Ltd. and any carrier, agent, or independent contractor engaged to transport or deliver a shipment.</li>
            <li><b>Package:</b> Any single container or envelope accepted by Overseas Logistics for delivery.</li>
            <li><b>Shipment:</b> All packages shipped by the same customer on the same day, from the same origin to the same destination/Consignee.</li>
            <li><b>Shipper:</b> The person or entity sending the shipment.</li>
            <li><b>Waybill:</b> Any shipping document, label, manifest, bill of lading, or similar item used by Overseas Logistics.</li>
          </ul>
 
          {/* 2 */}
          <h2 className="text-sm sm:text-base font-meduim text-gray-800 mt-6">2. AGREEMENT TO PROVIDE SERVICES</h2>
          <p>Overseas Logistics agrees to provide courier services between authorized service points in accordance with these General Terms and Conditions, the specific terms applicable to the product being used, and the applicable Rate Schedule and Schedule of Additional Charges in effect at the time of shipment. In case of conflict, the terms for the specific product shall govern.</p>
 
          {/* 3 */}
          <h2 className="text-sm sm:text-base font-meduim text-gray-800 mt-6">3. APPLICABLE LAW</h2>
          <p>These Terms shall be governed by the applicable laws of India. For international air shipments, the Carriage by Air Act (India) and the Convention shall apply.</p>
 
          {/* 4 */}
          <h2 className="text-sm sm:text-base font-meduim text-gray-800 mt-6">4. SHIPPING RATES</h2>
          <p>The Shipper agrees to pay the applicable shipping rates in effect at the time the shipment originates, subject to any active discounts. Overseas Logistics reserves the right to amend its Rate Schedules at any time upon notice.</p>
 
          {/* 5 */}
          <h2 className="text-sm sm:text-base font-meduim text-gray-800 mt-6">5. ADDITIONAL CHARGES</h2>
          <p>The following charges may apply in addition to standard shipping rates:</p>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>5.1. Account Number Correction:</b> Applied if the Waybill is missing or includes an incorrect account number.</li>
            <li><b>5.2. After-Hours Pickup:</b> Applied for pickup requests outside published business hours.</li>
            <li><b>5.3. Volumetric Weight:</b> Applied if the shipment's volumetric weight is higher than its actual weight.</li>
            <li><b>5.4. Fuel Surcharge:</b> May be applied on air and/or ground shipments upon notice.</li>
            <li><b>5.5. Remote Area Surcharge:</b> Applied if the destination is deemed remote or not directly serviced.</li>
            <li><b>5.6. Postal Code Correction:</b> Applied if the Waybill includes an incorrect or incomplete postal code.</li>
            <li><b>5.7. Weight Correction:</b> Applied if the Waybill includes an incorrect weight.</li>
            <li><b>5.8. Residential Delivery Fee:</b> Applied to any delivery to a non-commercially zoned location.</li>
            <li><b>5.9. Excess Weight Package Fee:</b> Applied to any trackable piece exceeding the prescribed weight limit.</li>
          </ul>
 
          {/* 6 */}
          <h2 className="text-sm sm:text-base font-meduim text-gray-800 mt-6">6. SALES TAXES, DUTIES, AND SURCHARGES</h2>
          <p>The party being billed is liable for and shall pay all GST or similar applicable taxes, surcharges, customs duties, and assessments related to the shipment.</p>
 
          {/* 7 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">7. BILLING</h2>
          <p>Billing correction credit requests must be received in writing and are subject to review and approval.</p>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li>Within 30 calendar days of invoice date: No fee.</li>
            <li>After 30 calendar days of invoice date: Subject to an administration fee, deducted from the credit amount.</li>
            <li>After 90 calendar days of invoice date: Requests will not be accepted.</li>
          </ul>
 
          {/* 8 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">8. PAYMENT TERMS</h2>
          <p>Invoices must be paid in full when due. Invoices overdue by more than 30 days will be subject to an additional charge of 2% per month. Additional fees will be charged for any dishonoured cheque or electronic transfer.</p>
 
          {/* 9 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">9. LIEN ON SHIPMENTS</h2>
          <p>Overseas Logistics shall have a lien on any shipment for all outstanding charges, fees, taxes, and duties. We may refuse to surrender possession of the shipment until such amounts are paid in full.</p>
 
          {/* 10 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">10. DELIVERY OF SHIPMENTS</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>10.1. Delivery:</b> Shipments will be delivered to the Consignee's address on the Waybill, but not necessarily to the named Consignee personally.</li>
            <li><b>10.2. Proof of Delivery (POD):</b> Confirmation of delivery is available by telephone, e-mail, or via our website's tracking page at no charge.</li>
            <li><b>10.3. Undeliverable Goods:</b> If a shipment cannot be delivered through no fault of Overseas Logistics, we may return the shipment to the Shipper at the expense of the party being charged.</li>
            <li><b>10.4. No Guarantee of Delivery Times:</b> Overseas Logistics does not guarantee its delivery times and shall not be liable for any loss or damages suffered as a result.</li>
            <li><b>10.5. Redirection Service:</b> A redirection service may be provided for goods in transit for a prescribed fee, available for up to 15 days post-delivery.</li>
          </ul>
 
          {/* 11 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">11. FORCE MAJEURE</h2>
          <p>Overseas Logistics shall not be liable for any loss, damage, or delay caused by circumstances beyond its control, including acts of God, public authorities, riots, strikes, labour disputes, civil commotion, disruptions in transport networks, inherent vice in the goods, or an act or default of the Shipper or Consignee.</p>
 
          {/* 12 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">12. LIABILITY AND EXCLUSIONS</h2>
          <p><b>12.1. Shipper's Responsibility to Insure:</b> Cargo must be insured by the Shipper/Consignee. Overseas Logistics will not be responsible for any loss or damage due to mishandling and assumes no liability.</p>
          <p><b>12.2. Liability Exclusions:</b> Overseas Logistics shall not be liable for:</p>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li>Any loss of income, profits, markets, reputation, or opportunity, or any indirect, incidental, special, or consequential damages.</li>
            <li>Loss or damage from Acts of God (earthquakes, cyclones, storms, flooding, fire, disease, fog, snow, or frost).</li>
            <li>Loss or damage from Force Majeure (war, accidents, strikes, embargoes, perils of the sea, local disputes, or civil commotions).</li>
            <li>National or local disruptions in sea, air, or ground transportation networks.</li>
            <li>Latent defects or inherent vice in the shipment's contents.</li>
            <li>Criminal acts of third parties such as theft and arson.</li>
            <li>Delays from customs clearance, work stoppage, or system failures.</li>
            <li>Loss or damage arising from your acts or omissions or breach of these Terms.</li>
          </ul>
 
          {/* 13 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">13. NOTICE OF CLAIM FOR LOSS OR DAMAGE</h2>
          <p>All claims must be submitted in writing within the strict time limits specified. Failure to comply may result in the claim being denied.</p>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>13.1. Standard Shipments:</b> Initial Notice within 30 days after delivery. Final Claim within 3 months of the original shipment date.</li>
            <li><b>13.2. International Air Shipments:</b> Notice of Claim within 30 days from the date of delivery.</li>
            <li><b>13.3. Statute of Limitations:</b> Legal action must be brought within 3 months from the date the shipment should have been delivered.</li>
            <li><b>13.4. Submission:</b> All claims must be submitted to Overseas Logistics Pvt. Ltd., Customer Service – Claims Department.</li>
          </ul>
 
          {/* 14 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">14. SHIPPER'S OBLIGATIONS</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>14.1. Packaging:</b> All shipments must be in defect-free, properly sealed cartons. Contents must be firmly held by an interior packaging system.</li>
            <li><b>14.2. Proper Labeling:</b> Each shipment must have a properly secured Overseas Logistics shipping label. Fragile items must be labeled "FRAGILE" with "UP" arrows on all sides.</li>
            <li><b>14.3. Accuracy of Information:</b> The Shipper is responsible for ensuring all information on the Waybill is correct.</li>
            <li><b>14.4. Account Number:</b> All Waybills require a valid Overseas Logistics Account Number in good standing.</li>
            <li><b>14.5. Shipping Restrictions:</b> Overseas Logistics does not service Post Office boxes or provide temperature-controlled courier services.</li>
          </ul>
 
          {/* 15 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">15. BUSINESS DAYS AND HOLIDAYS</h2>
          <p>Shipments will not be accepted or delivered on Saturdays, Sundays, or any statutory holiday in the jurisdiction where the service is to occur.</p>
 
          {/* 16 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">16. PROHIBITED SHIPMENTS</h2>
          <p>Overseas Logistics shall not carry any items classified as hazardous material, dangerous goods, or prohibited/restricted articles by IATA, ICAO, BCAS, or other regulatory agencies. This includes but is not limited to:</p>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li>Items prohibited by any law, statute, or regulation.</li>
            <li>Items requiring a special license or permit.</li>
            <li>Packages that are wet, leaking, or emit an odor.</li>
            <li>Radioactive, incendiary, corrosive, or flammable substances.</li>
            <li>Hazardous chemicals, explosives, firearms (or parts), ammunition, and firecrackers.</li>
            <li>Cyanides, precipitates, bullion, precious metals and stones, and jewellery.</li>
            <li>Currency of any nationality, securities, stamps, and negotiable instruments.</li>
            <li>Passports, credit/debit/ATM cards.</li>
            <li>Antiques, works of art, and lottery tickets.</li>
            <li>Livestock, fish, insects, animals, plants, and plant material.</li>
            <li>Human corpses, organs or body parts, blood, urine, and other liquid diagnostic specimens.</li>
            <li>Hazardous or bio-medical waste, and wet ice.</li>
            <li>Pornographic materials, contraband, narcotics, and psychotropic substances.</li>
            <li>Fragile glassware, crockery, and bone china.</li>
            <li>Shipments addressed to Post Office boxes.</li>
          </ul>
 
          {/* 17 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">17. RIGHTS OF OVERSEAS LOGISTICS</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>17.1. Refusal of Packages:</b> We reserve the right to refuse any package that may damage other shipments or is operationally impractical to transport.</li>
            <li><b>17.2. Right of Inspection:</b> We reserve the right to open and inspect any shipment at any time without cause or notice.</li>
            <li><b>17.3. Alternate Modes of Transportation:</b> We reserve the right to substitute alternate modes of transportation or routes.</li>
            <li><b>17.4. Use of Agents or Other Carriers:</b> We reserve the right to engage agents or other carriers to complete the delivery.</li>
          </ul>
 
          {/* 18 */}
          <h2 className="text-sm sm:text-base font-medium text-gray-800 mt-6">18. GENERAL PROVISIONS</h2>
          <ul className="list-disc pl-4 sm:pl-6 space-y-2">
            <li><b>18.1. Severability:</b> If any provision of these Terms is found to be invalid, it shall be severed, and the remaining provisions shall continue in full force.</li>
            <li><b>18.2. Waiver:</b> Any failure by Overseas Logistics to enforce a provision shall not constitute a waiver of that provision.</li>
            <li><b>18.3. Amendments and Notice:</b> Overseas Logistics may amend these Terms at any time by posting on our website at https://overseaslogistic.com/. Amendments are effective 30 days following posting.</li>
          </ul>
 
        </div>
      </div>
    </div>
  );
};
 
export default TermsConditions;