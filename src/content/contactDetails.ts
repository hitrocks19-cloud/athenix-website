/**
 * Phone number and street address.
 *
 * Kept out of company.ts on purpose: company.ts is also used by browser code,
 * and anything in it is downloaded by every visitor. Import this file only from
 * server components (pages, footer, policy text), never from "use client" files.
 *
 * Temporary switches (set to true to show the real details again):
 *   showPhone        the phone number
 *   showFullAddress  the full street address. While false, the site shows just "Thane".
 */
export const showPhone = false;
export const showFullAddress = false;

export const contactDetails = {
  phone: "+91 86900 27191",
  phoneHref: "tel:+918690027191",
  grievancePhone: "+91 86900 27191",
  address: {
    line1: "701, Parijat Arcade,",
    line2: "Vikram Nagar, Kalwa West,",
    line3: "Thane – 400605, Maharashtra, India",
  },
};

/** The address as it is shown on the site right now. */
export const addressText = showFullAddress
  ? `${contactDetails.address.line1} ${contactDetails.address.line2} ${contactDetails.address.line3}`
  : "Thane";
