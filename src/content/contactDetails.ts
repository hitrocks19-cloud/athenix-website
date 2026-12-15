/**
 * Phone number and street address.
 *
 * Kept out of company.ts on purpose: company.ts is also used by browser code,
 * and anything in it is downloaded by every visitor. Import this file only from
 * server components (pages, footer, policy text), never from "use client" files.
 *
 * Temporary switch: while `showPhoneAndAddress` is false the number and address
 * are hidden everywhere (footer, contact page, business details, policy text
 * and search-engine data). Set it to true to show them again.
 */
export const showPhoneAndAddress = false;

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
